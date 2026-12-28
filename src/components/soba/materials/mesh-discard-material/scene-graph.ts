import {
	ChangeDetectionStrategy,
	Component,
	CUSTOM_ELEMENTS_SCHEMA,
	DestroyRef,
	ElementRef,
	inject,
	signal,
	viewChild,
} from '@angular/core';
import { beforeRender, extend, NgtArgs, type NgtThreeEvent } from 'angular-three';
import { NgtsMeshDiscardMaterial } from 'angular-three-soba/materials';
import * as THREE from 'three';
import { IcosahedronGeometry, Mesh, MeshBasicMaterial, MeshStandardMaterial, SphereGeometry } from 'three';

@Component({
	selector: 'app-scene-graph',
	template: `
		<!-- invisible outer hitbox sphere using NgtsMeshDiscardMaterial -->
		<ngt-mesh [position.y]="1.2" (pointerover)="onOver($event)" (pointerout)="onOut($event)">
			<ngt-sphere-geometry *args="[1.4, 24, 24]" />
			<ngts-mesh-discard-material />
		</ngt-mesh>

		<!-- subtle non-interactive wireframe showing the invisible hitbox boundary -->
		<ngt-mesh [position.y]="1.2">
			<ngt-sphere-geometry *args="[1.4, 16, 12]" />
			<ngt-mesh-basic-material color="#64748b" wireframe transparent [opacity]="0.15" />
		</ngt-mesh>

		<!-- visible inner mesh reacting to pointer events on the discarded outer sphere -->
		<ngt-mesh #inner [position.y]="1.2" [scale]="hovered() ? 1.25 : 1">
			<ngt-icosahedron-geometry *args="[0.65, 1]" />
			<ngt-mesh-standard-material
				[color]="hovered() ? '#38bdf8' : '#f472b6'"
				[roughness]="0.3"
				[metalness]="0.4"
			/>
		</ngt-mesh>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtArgs, NgtsMeshDiscardMaterial],
})
export class SceneGraph {
	protected hovered = signal(false);

	private innerRef = viewChild<ElementRef<THREE.Mesh>>('inner');

	constructor() {
		extend({ IcosahedronGeometry, Mesh, MeshBasicMaterial, MeshStandardMaterial, SphereGeometry });

		inject(DestroyRef).onDestroy(() => {
			if (typeof document !== 'undefined') {
				document.body.style.cursor = 'auto';
			}
		});

		beforeRender(({ delta }) => {
			const inner = this.innerRef()?.nativeElement;
			if (inner) {
				const speed = this.hovered() ? 1.8 : 0.6;
				inner.rotation.x += delta * speed;
				inner.rotation.y += delta * speed;
			}
		});
	}

	protected onOver(event: NgtThreeEvent<PointerEvent>) {
		event.stopPropagation();
		this.hovered.set(true);
		if (typeof document !== 'undefined') {
			document.body.style.cursor = 'pointer';
		}
	}

	protected onOut(event: NgtThreeEvent<PointerEvent>) {
		event.stopPropagation();
		this.hovered.set(false);
		if (typeof document !== 'undefined') {
			document.body.style.cursor = 'auto';
		}
	}
}
