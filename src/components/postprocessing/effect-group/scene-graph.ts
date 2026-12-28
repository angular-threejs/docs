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
		<!-- emissive meshes to highlight bloom and vignette toggling -->
		<ngt-mesh #torusKnot [position.y]="0.2">
			<ngt-torus-knot-geometry *args="[0.7, 0.22, 128, 32]" />
			<ngt-mesh-standard-material
				color="#ff2d95"
				emissive="#ff2d95"
				[emissiveIntensity]="2"
				[metalness]="0.2"
				[roughness]="0.3"
			/>
		</ngt-mesh>

		<ngt-mesh #leftOrb [position]="[-2, 0, -0.5]">
			<ngt-sphere-geometry *args="[0.45, 32, 32]" />
			<ngt-mesh-standard-material color="#00f5ff" emissive="#00f5ff" [emissiveIntensity]="2.2" />
		</ngt-mesh>

		<ngt-mesh #rightOrb [position]="[2, 0, -0.5]">
			<ngt-sphere-geometry *args="[0.45, 32, 32]" />
			<ngt-mesh-standard-material color="#facc15" emissive="#facc15" [emissiveIntensity]="2.2" />
		</ngt-mesh>

		<ngt-mesh [rotation.x]="-Math.PI / 2" [position.y]="-1.2">
			<ngt-plane-geometry *args="[12, 12]" />
			<ngt-mesh-standard-material color="#1e1b4b" [metalness]="0.4" [roughness]="0.6" />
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

	effectsEnabled = input(true, { transform: booleanAttribute });

	private torusKnotRef = viewChild.required<ElementRef<THREE.Mesh>>('torusKnot');
	private leftOrbRef = viewChild.required<ElementRef<THREE.Mesh>>('leftOrb');
	private rightOrbRef = viewChild.required<ElementRef<THREE.Mesh>>('rightOrb');

	constructor() {
		beforeRender(({ clock }) => {
			const t = clock.getElapsedTime();
			const torusKnot = this.torusKnotRef().nativeElement;
			const leftOrb = this.leftOrbRef().nativeElement;
			const rightOrb = this.rightOrbRef().nativeElement;

			torusKnot.rotation.x = t * 0.35;
			torusKnot.rotation.y = t * 0.5;
			leftOrb.position.y = Math.sin(t * 2) * 0.4;
			rightOrb.position.y = Math.sin(t * 2 + Math.PI) * 0.4;
		});
	}
}
