import {
	booleanAttribute,
	ChangeDetectionStrategy,
	Component,
	computed,
	CUSTOM_ELEMENTS_SCHEMA,
	ElementRef,
	input,
	viewChild,
} from '@angular/core';
import { beforeRender, NgtArgs } from 'angular-three';
import {
	HalftoneShape,
	NgtpEffectComposer,
	NgtpHalftone,
	type NgtpHalftoneOptions,
} from 'angular-three-postprocessing';
import * as THREE from 'three';

@Component({
	selector: 'app-scene-graph',
	template: `
		<ngt-directional-light [intensity]="2.4" [position]="[4, 5, 4]" color="#fff7ed" />
		<ngt-point-light [intensity]="1.5" [position]="[-4, 2, 3]" color="#38bdf8" [decay]="0" />

		<!-- vibrant lit forms highlight rotated rgb halftone channels -->
		<ngt-mesh #torusKnot [position.y]="0.2">
			<ngt-torus-knot-geometry *args="[0.85, 0.28, 128, 32]" />
			<ngt-mesh-standard-material color="#ff3e7f" [metalness]="0.2" [roughness]="0.35" />
		</ngt-mesh>

		<ngt-mesh [position]="[-2.1, -0.1, -0.4]">
			<ngt-sphere-geometry *args="[0.65, 32, 32]" />
			<ngt-mesh-standard-material color="#00e5ff" [metalness]="0.15" [roughness]="0.3" />
		</ngt-mesh>

		<ngt-mesh [position]="[2.1, -0.1, -0.4]">
			<ngt-cone-geometry *args="[0.65, 1.3, 32]" />
			<ngt-mesh-standard-material color="#facc15" [metalness]="0.15" [roughness]="0.35" />
		</ngt-mesh>

		<ngt-mesh [rotation.x]="-Math.PI / 2" [position.y]="-1.2">
			<ngt-plane-geometry *args="[16, 16]" />
			<ngt-mesh-standard-material color="#312e81" [metalness]="0.2" [roughness]="0.6" />
		</ngt-mesh>

		<ngtp-effect-composer>
			<ngtp-halftone [options]="halftoneOptions()" />
		</ngtp-effect-composer>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtArgs, NgtpEffectComposer, NgtpHalftone],
})
export class SceneGraph {
	protected readonly Math = Math;

	shape = input(HalftoneShape.Dot);
	radius = input(4);
	scatter = input(0);
	greyscale = input(false, { transform: booleanAttribute });

	protected halftoneOptions = computed<NgtpHalftoneOptions>(() => ({
		shape: this.shape(),
		radius: this.radius(),
		scatter: this.scatter(),
		greyscale: this.greyscale(),
	}));

	private torusKnotRef = viewChild.required<ElementRef<THREE.Mesh>>('torusKnot');

	constructor() {
		beforeRender(({ delta }) => {
			const mesh = this.torusKnotRef().nativeElement;
			mesh.rotation.x += delta * 0.35;
			mesh.rotation.y += delta * 0.45;
		});
	}
}
