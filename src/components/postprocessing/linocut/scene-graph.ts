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
import { NgtpEffectComposer, NgtpLinocut, type NgtpLinocutOptions } from 'angular-three-postprocessing';
import * as THREE from 'three';

@Component({
	selector: 'app-scene-graph',
	template: `
		<ngt-directional-light [intensity]="2.6" [position]="[5, 6, 4]" />

		<!-- bold lit silhouettes carve high-contrast linocut lines -->
		<ngt-mesh #torusKnot [position.y]="0.2">
			<ngt-torus-knot-geometry *args="[0.9, 0.3, 128, 32]" />
			<ngt-mesh-standard-material color="#f8fafc" [metalness]="0.1" [roughness]="0.45" />
		</ngt-mesh>

		<ngt-mesh [position]="[-2.1, -0.15, -0.4]">
			<ngt-sphere-geometry *args="[0.65, 32, 32]" />
			<ngt-mesh-standard-material color="#cbd5e1" [metalness]="0.1" [roughness]="0.5" />
		</ngt-mesh>

		<ngt-mesh [position]="[2.1, -0.15, -0.4]">
			<ngt-cone-geometry *args="[0.7, 1.4, 32]" />
			<ngt-mesh-standard-material color="#e2e8f0" [metalness]="0.1" [roughness]="0.5" />
		</ngt-mesh>

		<ngt-mesh [rotation.x]="-Math.PI / 2" [position.y]="-1.2">
			<ngt-plane-geometry *args="[16, 16]" />
			<ngt-mesh-standard-material color="#475569" [metalness]="0.1" [roughness]="0.8" />
		</ngt-mesh>

		<ngtp-effect-composer>
			<ngtp-linocut [options]="linocutOptions()" />
		</ngtp-effect-composer>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtArgs, NgtpEffectComposer, NgtpLinocut],
})
export class SceneGraph {
	protected readonly Math = Math;

	scale = input(0.85);
	noiseScale = input(0.15);
	rotation = input(0);

	protected linocutOptions = computed<NgtpLinocutOptions>(() => ({
		scale: this.scale(),
		noiseScale: this.noiseScale(),
		rotation: this.rotation(),
	}));

	private torusKnotRef = viewChild.required<ElementRef<THREE.Mesh>>('torusKnot');

	constructor() {
		beforeRender(({ delta }) => {
			const mesh = this.torusKnotRef().nativeElement;
			mesh.rotation.x += delta * 0.3;
			mesh.rotation.y += delta * 0.45;
		});
	}
}
