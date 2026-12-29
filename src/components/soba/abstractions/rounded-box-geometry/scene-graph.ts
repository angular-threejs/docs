import {
	ChangeDetectionStrategy,
	Component,
	computed,
	CUSTOM_ELEMENTS_SCHEMA,
	effect,
	ElementRef,
	input,
	viewChild,
} from '@angular/core';
import { beforeRender, extend, NgtArgs } from 'angular-three';
import { NgtsRoundedBoxGeometry } from 'angular-three-soba/abstractions';
import * as THREE from 'three';
import { InstancedMesh, MeshStandardMaterial } from 'three';

const PALETTE = ['#38bdf8', '#818cf8', '#c084fc', '#f472b6', '#fb7185', '#fb923c', '#facc15', '#4ade80', '#2dd4bf'];

@Component({
	selector: 'app-scene-graph',
	template: `
		<ngt-instanced-mesh #instanced *args="[undefined, undefined, count]" [position.y]="1.0">
			<ngts-rounded-box-geometry [options]="geometryOptions()" />
			<ngt-mesh-standard-material [roughness]="0.25" [metalness]="0.35" />
		</ngt-instanced-mesh>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtArgs, NgtsRoundedBoxGeometry],
})
export class SceneGraph {
	protected readonly count = PALETTE.length;

	radius = input(0.14);
	smoothness = input(4);
	bevelSegments = input(4);

	protected geometryOptions = computed(() => ({
		width: 0.9,
		height: 0.9,
		depth: 0.9,
		radius: this.radius(),
		smoothness: this.smoothness(),
		bevelSegments: this.bevelSegments(),
	}));

	private instancedRef = viewChild<ElementRef<THREE.InstancedMesh>>('instanced');
	private readonly dummy = new THREE.Object3D();
	private readonly color = new THREE.Color();

	constructor() {
		extend({ InstancedMesh, MeshStandardMaterial });

		effect(() => {
			const mesh = this.instancedRef()?.nativeElement;
			if (!mesh) return;

			for (let i = 0; i < this.count; i++) {
				this.color.set(PALETTE[i]);
				mesh.setColorAt(i, this.color);
			}
			if (mesh.instanceColor) {
				mesh.instanceColor.needsUpdate = true;
			}
		});

		beforeRender(({ clock }) => {
			const mesh = this.instancedRef()?.nativeElement;
			if (!mesh) return;

			const t = clock.elapsedTime;
			for (let i = 0; i < this.count; i++) {
				const row = Math.floor(i / 3) - 1;
				const col = (i % 3) - 1;
				this.dummy.position.set(col * 1.45, Math.sin(t * 1.5 + i * 0.6) * 0.2, row * 1.45);
				this.dummy.rotation.set(t * 0.4 + i * 0.2, t * 0.6 + i * 0.3, 0);
				this.dummy.updateMatrix();
				mesh.setMatrixAt(i, this.dummy.matrix);
			}
			mesh.instanceMatrix.needsUpdate = true;
		});
	}
}
