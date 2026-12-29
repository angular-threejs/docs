import {
	booleanAttribute,
	ChangeDetectionStrategy,
	Component,
	CUSTOM_ELEMENTS_SCHEMA,
	ElementRef,
	input,
	viewChild,
} from '@angular/core';
import { beforeRender, NgtArgs } from 'angular-three';
import { NgtpBloom, NgtpEffectComposer, NgtpEffectGroup, NgtpVignette } from 'angular-three-postprocessing';
import * as THREE from 'three';

@Component({
	selector: 'app-scene-graph',
	template: `
		<!-- grounded studio lighting keeps the archway readable even with effects disabled -->
		<ngt-ambient-light [intensity]="0.45" />
		<ngt-directional-light [intensity]="1.4" [position]="[3, 5, 4]" color="#e0e7ff" />

		<!-- dark reflective stage floor and stepped central dais -->
		<ngt-mesh [rotation.x]="-Math.PI / 2" [position.y]="-1.25">
			<ngt-plane-geometry *args="[16, 16]" />
			<ngt-mesh-standard-material color="#0f172a" [metalness]="0.55" [roughness]="0.35" />
		</ngt-mesh>
		<ngt-mesh [position.y]="-1.16">
			<ngt-box-geometry *args="[4.5, 0.18, 2.1]" />
			<ngt-mesh-standard-material color="#1e1b4b" [metalness]="0.35" [roughness]="0.45" />
		</ngt-mesh>
		<ngt-mesh [position.y]="-0.96">
			<ngt-cylinder-geometry *args="[0.95, 1.15, 0.22, 32]" />
			<ngt-mesh-standard-material color="#1e1b4b" [metalness]="0.4" [roughness]="0.4" />
		</ngt-mesh>

		<!-- twin architectural pillars with inlaid glowing cyan vertical strips -->
		@for (side of pillarSides; track side) {
			<ngt-group [position]="[side * 1.65, -0.21, 0]">
				<ngt-mesh>
					<ngt-box-geometry *args="[0.48, 1.72, 0.56]" />
					<ngt-mesh-standard-material color="#1e1b4b" [metalness]="0.45" [roughness]="0.4" />
				</ngt-mesh>
				<ngt-mesh [position.y]="-0.8">
					<ngt-box-geometry *args="[0.64, 0.16, 0.7]" />
					<ngt-mesh-standard-material color="#312e81" [metalness]="0.45" [roughness]="0.4" />
				</ngt-mesh>
				<ngt-mesh [position.y]="0.82">
					<ngt-box-geometry *args="[0.62, 0.14, 0.68]" />
					<ngt-mesh-standard-material color="#312e81" [metalness]="0.45" [roughness]="0.4" />
				</ngt-mesh>
				<!-- front and inner inlaid cyan light strips -->
				<ngt-mesh [position]="[0, 0.02, 0.28]">
					<ngt-box-geometry *args="[0.07, 1.48, 0.04]" />
					<ngt-mesh-standard-material color="#00f5ff" emissive="#00f5ff" [emissiveIntensity]="2.2" />
				</ngt-mesh>
				<ngt-mesh [position]="[-side * 0.24, 0.02, 0.08]">
					<ngt-box-geometry *args="[0.04, 1.48, 0.08]" />
					<ngt-mesh-standard-material color="#00f5ff" emissive="#00f5ff" [emissiveIntensity]="2.2" />
				</ngt-mesh>
			</ngt-group>
		}

		<!-- overhead emissive hot-magenta halo arch crowning the archway -->
		<ngt-mesh [position.y]="0.62" [scale]="[1, 0.8, 1]">
			<ngt-torus-geometry *args="[1.65, 0.085, 20, 64, Math.PI]" />
			<ngt-mesh-standard-material color="#ff2d95" emissive="#ff2d95" [emissiveIntensity]="2" />
		</ngt-mesh>

		<!-- slowly rotating faceted golden-amber beacon crystal -->
		<ngt-mesh #beacon [position.y]="0.25">
			<ngt-octahedron-geometry *args="[0.52, 0]" />
			<ngt-mesh-standard-material
				color="#facc15"
				emissive="#f59e0b"
				[emissiveIntensity]="2.2"
				[metalness]="0.2"
				[roughness]="0.2"
				flatShading
			/>
		</ngt-mesh>

		<ngtp-effect-composer>
			<ngtp-effect-group [enabled]="effectsEnabled()">
				<ngtp-bloom
					[options]="{
						luminanceThreshold: 0.4,
						luminanceSmoothing: 0.6,
						intensity: 1.5,
						mipmapBlur: true,
					}"
				/>
				<ngtp-vignette [options]="{ offset: 0.3, darkness: 0.75 }" />
			</ngtp-effect-group>
		</ngtp-effect-composer>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtArgs, NgtpEffectComposer, NgtpEffectGroup, NgtpBloom, NgtpVignette],
})
export class SceneGraph {
	protected readonly Math = Math;
	protected readonly pillarSides = [-1, 1];

	effectsEnabled = input(true, { transform: booleanAttribute });

	private beaconRef = viewChild.required<ElementRef<THREE.Mesh>>('beacon');

	constructor() {
		beforeRender(({ delta }) => {
			const beacon = this.beaconRef().nativeElement;
			beacon.rotation.y += delta * 0.65;
			beacon.rotation.x += delta * 0.2;
		});
	}
}
