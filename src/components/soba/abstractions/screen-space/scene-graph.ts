import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, viewChild } from '@angular/core';
import { beforeRender, extend, NgtArgs } from 'angular-three';
import { NgtsScreenSpace } from 'angular-three-soba/abstractions';
import * as THREE from 'three';
import {
	BoxGeometry,
	Group,
	Mesh,
	MeshStandardMaterial,
	OctahedronGeometry,
	TorusGeometry,
	TorusKnotGeometry,
} from 'three';

@Component({
	selector: 'app-scene-graph',
	template: `
		<!-- world-space center scene to orbit around -->
		<ngt-mesh #center [position.y]="1.35">
			<ngt-torus-knot-geometry *args="[0.75, 0.24, 128, 32]" />
			<ngt-mesh-standard-material color="#f97316" [roughness]="0.3" [metalness]="0.35" />
		</ngt-mesh>

		<ngt-mesh [position]="[-2.2, 0.45, -1.2]">
			<ngt-box-geometry *args="[0.9, 0.9, 0.9]" />
			<ngt-mesh-standard-material color="#818cf8" [roughness]="0.4" [metalness]="0.2" />
		</ngt-mesh>

		<ngt-mesh [position]="[2.2, 0.45, 1.0]">
			<ngt-box-geometry *args="[0.9, 0.9, 0.9]" />
			<ngt-mesh-standard-material color="#34d399" [roughness]="0.4" [metalness]="0.2" />
		</ngt-mesh>

		<!-- camera-locked 3D badge anchored at depth 4 in front of the camera -->
		<ngts-screen-space [options]="{ depth: 4 }">
			<ngt-group [position]="[1.3, 0.85, 0]">
				<ngt-mesh #badge>
					<ngt-octahedron-geometry *args="[0.22, 0]" />
					<ngt-mesh-standard-material
						color="#38bdf8"
						emissive="#0284c7"
						[emissiveIntensity]="0.45"
						[roughness]="0.2"
						[metalness]="0.6"
					/>
				</ngt-mesh>
				<ngt-mesh>
					<ngt-torus-geometry *args="[0.34, 0.035, 16, 48]" />
					<ngt-mesh-standard-material
						color="#e2e8f0"
						emissive="#38bdf8"
						[emissiveIntensity]="0.25"
						[roughness]="0.25"
						[metalness]="0.7"
					/>
				</ngt-mesh>
			</ngt-group>
		</ngts-screen-space>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtArgs, NgtsScreenSpace],
})
export class SceneGraph {
	private centerRef = viewChild<ElementRef<THREE.Mesh>>('center');
	private badgeRef = viewChild<ElementRef<THREE.Mesh>>('badge');

	constructor() {
		extend({
			BoxGeometry,
			Group,
			Mesh,
			MeshStandardMaterial,
			OctahedronGeometry,
			TorusGeometry,
			TorusKnotGeometry,
		});

		beforeRender(({ delta }) => {
			const center = this.centerRef()?.nativeElement;
			if (center) {
				center.rotation.x += delta * 0.35;
				center.rotation.y += delta * 0.5;
			}

			const badge = this.badgeRef()?.nativeElement;
			if (badge) {
				badge.rotation.y += delta * 1.4;
				badge.rotation.x += delta * 0.7;
			}
		});
	}
}
