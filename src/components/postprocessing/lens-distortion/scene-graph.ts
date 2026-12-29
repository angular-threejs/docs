import {
	ChangeDetectionStrategy,
	Component,
	computed,
	CUSTOM_ELEMENTS_SCHEMA,
	ElementRef,
	input,
	viewChild,
} from '@angular/core';
import { beforeRender, NgtArgs } from 'angular-three';
import { NgtpEffectComposer, NgtpLensDistortion, type NgtpLensDistortionOptions } from 'angular-three-postprocessing';
import * as THREE from 'three';

@Component({
	selector: 'app-scene-graph',
	template: `
		<ngt-directional-light [intensity]="1.8" [position]="[4, 6, 4]" />

		<!-- crisp floor and backdrop grids make radial distortion immediately clear -->
		<ngt-grid-helper *args="[16, 16, '#38bdf8', '#1e3a5f']" [position.y]="-1.5" />
		<ngt-grid-helper *args="[16, 16, '#38bdf8', '#1e3a5f']" [rotation.x]="Math.PI / 2" [position.z]="-3.5" />

		<ngt-mesh #cube [position.y]="0.2">
			<ngt-box-geometry *args="[1.4, 1.4, 1.4]" />
			<ngt-mesh-standard-material color="#38bdf8" [metalness]="0.2" [roughness]="0.35" />
		</ngt-mesh>

		<ngt-mesh [position]="[-2.4, 0, -1]">
			<ngt-box-geometry *args="[0.7, 3, 0.7]" />
			<ngt-mesh-standard-material color="#f43f5e" [metalness]="0.2" [roughness]="0.4" />
		</ngt-mesh>

		<ngt-mesh [position]="[2.4, 0, -1]">
			<ngt-box-geometry *args="[0.7, 3, 0.7]" />
			<ngt-mesh-standard-material color="#f59e0b" [metalness]="0.2" [roughness]="0.4" />
		</ngt-mesh>

		<ngtp-effect-composer>
			<ngtp-lens-distortion [options]="lensOptions()" />
		</ngtp-effect-composer>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtArgs, NgtpEffectComposer, NgtpLensDistortion],
})
export class SceneGraph {
	protected readonly Math = Math;

	distortionX = input(0.2);
	distortionY = input(0.2);
	focalLength = input(1);
	skew = input(0);

	protected lensOptions = computed<NgtpLensDistortionOptions>(() => ({
		distortion: [this.distortionX(), this.distortionY()],
		focalLength: [this.focalLength(), this.focalLength()],
		skew: this.skew(),
	}));

	private cubeRef = viewChild.required<ElementRef<THREE.Mesh>>('cube');

	constructor() {
		beforeRender(({ delta }) => {
			const cube = this.cubeRef().nativeElement;
			cube.rotation.x += delta * 0.4;
			cube.rotation.y += delta * 0.5;
		});
	}
}
