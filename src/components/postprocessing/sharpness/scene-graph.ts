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
import { NgtpEffectComposer, NgtpSharpness, type NgtpSharpnessOptions } from 'angular-three-postprocessing';
import * as THREE from 'three';

@Component({
	selector: 'app-scene-graph',
	template: `
		<ngt-directional-light [intensity]="2" [position]="[4, 6, 4]" />

		<!-- faceted geometry highlights laplacian edge sharpening -->
		<ngt-mesh #icosahedron [position.y]="0.2">
			<ngt-icosahedron-geometry *args="[1.1, 1]" />
			<ngt-mesh-standard-material color="#38bdf8" [metalness]="0.3" [roughness]="0.45" flatShading />
		</ngt-mesh>

		<ngt-mesh #leftOctahedron [position]="[-2.1, -0.1, -0.6]">
			<ngt-octahedron-geometry *args="[0.75, 0]" />
			<ngt-mesh-standard-material color="#f43f5e" [metalness]="0.25" [roughness]="0.4" flatShading />
		</ngt-mesh>

		<ngt-mesh #rightDodecahedron [position]="[2.1, -0.1, -0.6]">
			<ngt-dodecahedron-geometry *args="[0.7, 0]" />
			<ngt-mesh-standard-material color="#f59e0b" [metalness]="0.25" [roughness]="0.4" flatShading />
		</ngt-mesh>

		<ngt-grid-helper *args="[14, 20, '#475569', '#1e293b']" [position.y]="-1.3" />

		<ngtp-effect-composer>
			<ngtp-sharpness [options]="sharpnessOptions()" />
		</ngtp-effect-composer>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtArgs, NgtpEffectComposer, NgtpSharpness],
})
export class SceneGraph {
	sharpness = input(1.5);
	radius = input(1);

	protected sharpnessOptions = computed<NgtpSharpnessOptions>(() => ({
		sharpness: this.sharpness(),
		radius: this.radius(),
	}));

	private icosahedronRef = viewChild.required<ElementRef<THREE.Mesh>>('icosahedron');
	private leftOctahedronRef = viewChild.required<ElementRef<THREE.Mesh>>('leftOctahedron');
	private rightDodecahedronRef = viewChild.required<ElementRef<THREE.Mesh>>('rightDodecahedron');

	constructor() {
		beforeRender(({ delta }) => {
			const icosahedron = this.icosahedronRef().nativeElement;
			const left = this.leftOctahedronRef().nativeElement;
			const right = this.rightDodecahedronRef().nativeElement;

			icosahedron.rotation.y += delta * 0.4;
			icosahedron.rotation.x += delta * 0.2;
			left.rotation.y -= delta * 0.5;
			right.rotation.y += delta * 0.5;
		});
	}
}
