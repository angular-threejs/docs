import {
	ChangeDetectionStrategy,
	Component,
	computed,
	CUSTOM_ELEMENTS_SCHEMA,
	ElementRef,
	input,
	signal,
	viewChild,
} from '@angular/core';
import { beforeRender, NgtArgs } from 'angular-three';
import { cursor } from 'angular-three-soba/misc';
import { meshBounds } from 'angular-three-soba/performances';
import * as THREE from 'three';

@Component({
	selector: 'app-scene-graph',
	template: `
		<ngt-mesh #knot [raycast]="raycastFn()" (pointerover)="hovered.set(true)" (pointerout)="hovered.set(false)">
			<ngt-torus-knot-geometry *args="[1.1, 0.3, 192, 32]" />
			<ngt-mesh-standard-material
				[color]="hovered() ? '#f97316' : '#6366f1'"
				[metalness]="0.35"
				[roughness]="0.3"
			/>
		</ngt-mesh>

		<!-- wireframe visualizer matching the mesh bounding sphere -->
		<ngt-mesh #bounds [visible]="showBounds()" [raycast]="noRaycast">
			<ngt-sphere-geometry *args="[1, 24, 16]" />
			<ngt-mesh-basic-material
				wireframe
				transparent
				[opacity]="hovered() ? 0.45 : 0.2"
				[color]="hovered() ? '#f97316' : '#38bdf8'"
			/>
		</ngt-mesh>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtArgs],
})
export class SceneGraph {
	useMeshBounds = input(true);
	showBounds = input(true);

	private knotRef = viewChild<ElementRef<THREE.Mesh>>('knot');
	private boundsRef = viewChild<ElementRef<THREE.Mesh>>('bounds');

	protected hovered = signal(false);
	protected raycastFn = computed(() => (this.useMeshBounds() ? meshBounds : THREE.Mesh.prototype.raycast));
	protected readonly noRaycast = () => undefined;

	private zero = new THREE.Vector3();

	constructor() {
		cursor(this.hovered);

		beforeRender(({ delta }) => {
			const knot = this.knotRef()?.nativeElement;
			if (!knot) return;

			knot.rotation.x += delta * 0.25;
			knot.rotation.y += delta * 0.4;

			const bounds = this.boundsRef()?.nativeElement;
			if (bounds) {
				if (!knot.geometry.boundingSphere) {
					knot.geometry.computeBoundingSphere();
				}
				const sphere = knot.geometry.boundingSphere;
				knot.updateMatrixWorld();
				bounds.scale.setScalar(sphere?.radius ?? 1.8);
				bounds.position.copy(sphere?.center ?? this.zero);
				knot.localToWorld(bounds.position);
			}
		});
	}
}
