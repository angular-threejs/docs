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
import { NgtpAutofocus, NgtpEffectComposer } from 'angular-three-postprocessing';
import * as THREE from 'three';

@Component({
	selector: 'app-scene-graph',
	template: `
		<ngt-directional-light [intensity]="1.8" [position]="[4, 6, 5]" />

		<!-- near, mid, and far meshes to demonstrate pointer-driven autofocus -->
		<ngt-mesh [position]="[-2.1, 0, 2.4]">
			<ngt-sphere-geometry *args="[0.6, 32, 32]" />
			<ngt-mesh-standard-material color="#f43f5e" [metalness]="0.25" [roughness]="0.3" />
		</ngt-mesh>

		<ngt-mesh [position]="[-0.9, 0.25, 0.6]" [rotation.y]="0.4">
			<ngt-torus-geometry *args="[0.55, 0.2, 24, 48]" />
			<ngt-mesh-standard-material color="#f97316" [metalness]="0.25" [roughness]="0.35" />
		</ngt-mesh>

		<ngt-mesh #centerMesh [position]="[0.1, 0.15, -1.2]">
			<ngt-torus-knot-geometry *args="[0.65, 0.2, 128, 32]" />
			<ngt-mesh-standard-material color="#10b981" [metalness]="0.3" [roughness]="0.25" />
		</ngt-mesh>

		<ngt-mesh [position]="[1.3, 0.2, -3.2]">
			<ngt-octahedron-geometry *args="[0.75, 0]" />
			<ngt-mesh-standard-material color="#3b82f6" [metalness]="0.25" [roughness]="0.3" flatShading />
		</ngt-mesh>

		<ngt-mesh [position]="[2.4, 0.35, -5.2]">
			<ngt-icosahedron-geometry *args="[0.85, 0]" />
			<ngt-mesh-standard-material color="#a855f7" [metalness]="0.25" [roughness]="0.35" flatShading />
		</ngt-mesh>

		<ngt-mesh [rotation.x]="-Math.PI / 2" [position]="[0, -1.1, -1.5]">
			<ngt-plane-geometry *args="[18, 18]" />
			<ngt-mesh-standard-material color="#1e293b" [metalness]="0.3" [roughness]="0.7" />
		</ngt-mesh>

		<ngtp-effect-composer>
			<ngtp-autofocus [options]="autofocusOptions()" />
		</ngtp-effect-composer>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtArgs, NgtpEffectComposer, NgtpAutofocus],
})
export class SceneGraph {
	protected readonly Math = Math;

	mouse = input(true, { transform: booleanAttribute });
	smoothTime = input(0.25);
	bokehScale = input(6);
	debug = input(false, { transform: booleanAttribute });

	protected autofocusOptions = computed(() => ({
		mouse: this.mouse(),
		smoothTime: this.smoothTime(),
		bokehScale: this.bokehScale(),
		focusRange: 2,
		debug: this.debug() ? 0.15 : undefined,
	}));

	private centerMeshRef = viewChild.required<ElementRef<THREE.Mesh>>('centerMesh');

	constructor() {
		beforeRender(({ delta }) => {
			const mesh = this.centerMeshRef().nativeElement;
			mesh.rotation.x += delta * 0.3;
			mesh.rotation.y += delta * 0.5;
		});
	}
}
