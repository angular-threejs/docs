import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, viewChild } from '@angular/core';
import { beforeRender, extend, NgtArgs } from 'angular-three';
import { NgtsScreenSizer } from 'angular-three-soba/abstractions';
import * as THREE from 'three';
import { BoxGeometry, Mesh, MeshStandardMaterial, OctahedronGeometry, TorusGeometry } from 'three';

@Component({
	selector: 'app-scene-graph',
	template: `
		<!-- normal world-space mesh: shrinks and grows with camera zoom -->
		<ngt-mesh #worldBox [position]="[-1.8, 1.1, 0]">
			<ngt-box-geometry *args="[1.1, 1.1, 1.1]" />
			<ngt-mesh-standard-material color="#f97316" [roughness]="0.35" [metalness]="0.25" />
		</ngt-mesh>

		<!-- pixel-constant marker: 1 local unit = 1 CSS pixel regardless of zoom -->
		<ngts-screen-sizer [options]="{ scale: 1, position: [1.8, 1.1, 0] }">
			<ngt-mesh #marker>
				<ngt-octahedron-geometry *args="[28, 0]" />
				<ngt-mesh-standard-material
					color="#38bdf8"
					emissive="#0284c7"
					[emissiveIntensity]="0.35"
					[roughness]="0.25"
					[metalness]="0.5"
				/>
			</ngt-mesh>
			<ngt-mesh>
				<ngt-torus-geometry *args="[42, 4, 16, 48]" />
				<ngt-mesh-standard-material color="#e2e8f0" [roughness]="0.25" [metalness]="0.6" />
			</ngt-mesh>
		</ngts-screen-sizer>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtArgs, NgtsScreenSizer],
})
export class SceneGraph {
	private worldBoxRef = viewChild<ElementRef<THREE.Mesh>>('worldBox');
	private markerRef = viewChild<ElementRef<THREE.Mesh>>('marker');

	constructor() {
		extend({ BoxGeometry, Mesh, MeshStandardMaterial, OctahedronGeometry, TorusGeometry });

		beforeRender(({ delta }) => {
			const worldBox = this.worldBoxRef()?.nativeElement;
			if (worldBox) {
				worldBox.rotation.x += delta * 0.4;
				worldBox.rotation.y += delta * 0.55;
			}

			const marker = this.markerRef()?.nativeElement;
			if (marker) {
				marker.rotation.y += delta * 0.9;
				marker.rotation.z += delta * 0.45;
			}
		});
	}
}
