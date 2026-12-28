import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, viewChild } from '@angular/core';
import { beforeRender, extend, NgtArgs } from 'angular-three';
import { NgtsTrail } from 'angular-three-soba/staging';
import * as THREE from 'three';
import { Mesh, MeshBasicMaterial, SphereGeometry } from 'three';

@Component({
	selector: 'app-scene-graph',
	template: `
		<ngts-trail
			[options]="{
				width: 1.4,
				length: 6,
				decay: 1,
				color: '#38bdf8',
				attenuation: attenuation,
			}"
		>
			<ngt-mesh #sphere>
				<ngt-sphere-geometry *args="[0.22, 24, 24]" />
				<ngt-mesh-basic-material color="#7dd3fc" [toneMapped]="false" />
			</ngt-mesh>
		</ngts-trail>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtArgs, NgtsTrail],
})
export class SceneGraph {
	protected readonly attenuation = (width: number) => width * width;

	private sphereRef = viewChild<ElementRef<THREE.Mesh>>('sphere');

	constructor() {
		extend({ Mesh, MeshBasicMaterial, SphereGeometry });

		beforeRender(({ clock }) => {
			const sphere = this.sphereRef()?.nativeElement;
			if (!sphere) return;

			const t = clock.elapsedTime;
			sphere.position.set(Math.sin(t * 2) * 2.2, Math.sin(t * 3) * 1.1, Math.cos(t * 2) * 1.5);
		});
	}
}
