import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, viewChild } from '@angular/core';
import { beforeRender, extend, NgtArgs } from 'angular-three';
import { NgtsOutlines } from 'angular-three-soba/abstractions';
import * as THREE from 'three';
import { Mesh, MeshStandardMaterial, TorusKnotGeometry } from 'three';

@Component({
	selector: 'app-scene-graph',
	template: `
		<ngt-mesh #mesh [position.y]="1.2">
			<ngt-torus-knot-geometry *args="[0.75, 0.25, 128, 32]" />
			<ngt-mesh-standard-material color="#f97316" [roughness]="0.35" [metalness]="0.2" />
			<ngts-outlines [options]="{ thickness: 0.06, color: '#38bdf8' }" />
		</ngt-mesh>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtArgs, NgtsOutlines],
})
export class SceneGraph {
	private meshRef = viewChild<ElementRef<THREE.Mesh>>('mesh');

	constructor() {
		extend({ Mesh, MeshStandardMaterial, TorusKnotGeometry });

		beforeRender(({ delta }) => {
			const mesh = this.meshRef()?.nativeElement;
			if (mesh) {
				mesh.rotation.x += delta * 0.4;
				mesh.rotation.y += delta * 0.6;
			}
		});
	}
}
