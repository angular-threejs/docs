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
import { NgtpEffectComposer, NgtpKuwahara, type NgtpKuwaharaOptions } from 'angular-three-postprocessing';
import * as THREE from 'three';

@Component({
	selector: 'app-scene-graph',
	template: `
		<ngt-directional-light [intensity]="2.2" [position]="[5, 6, 4]" color="#fde68a" />
		<ngt-point-light [intensity]="1.6" [position]="[-4, 2, 3]" color="#f472b6" [decay]="0" />

		<!-- colorful forms showcase painterly anisotropic brushstrokes -->
		<ngt-mesh #torusKnot [position.y]="0.25">
			<ngt-torus-knot-geometry *args="[0.85, 0.28, 128, 32]" />
			<ngt-mesh-standard-material color="#f97316" [metalness]="0.2" [roughness]="0.35" />
		</ngt-mesh>

		<ngt-mesh [position]="[-2, -0.1, -0.5]">
			<ngt-sphere-geometry *args="[0.7, 32, 32]" />
			<ngt-mesh-standard-material color="#14b8a6" [metalness]="0.15" [roughness]="0.3" />
		</ngt-mesh>

		<ngt-mesh [position]="[2, 0, -0.6]" [rotation]="[0.4, 0.6, 0]">
			<ngt-box-geometry *args="[1.1, 1.1, 1.1]" />
			<ngt-mesh-standard-material color="#ec4899" [metalness]="0.15" [roughness]="0.35" />
		</ngt-mesh>

		<ngt-mesh [position]="[-0.4, 1.3, -2]">
			<ngt-dodecahedron-geometry *args="[0.65, 0]" />
			<ngt-mesh-standard-material color="#facc15" [metalness]="0.2" [roughness]="0.35" />
		</ngt-mesh>

		<ngt-mesh [rotation.x]="-Math.PI / 2" [position.y]="-1.2">
			<ngt-plane-geometry *args="[16, 16]" />
			<ngt-mesh-standard-material color="#312e81" [metalness]="0.1" [roughness]="0.7" />
		</ngt-mesh>

		<ngtp-effect-composer>
			<ngtp-kuwahara [options]="kuwaharaOptions()" />
		</ngtp-effect-composer>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtArgs, NgtpEffectComposer, NgtpKuwahara],
})
export class SceneGraph {
	protected readonly Math = Math;

	radius = input(5);
	sectorCount = input(8);

	protected kuwaharaOptions = computed<NgtpKuwaharaOptions>(() => ({
		radius: this.radius(),
		sectorCount: this.sectorCount(),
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
