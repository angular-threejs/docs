import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, viewChild } from '@angular/core';
import { beforeRender, extend } from 'angular-three';
import { NgtsStars } from 'angular-three-soba/staging';
import * as THREE from 'three';
import { Group } from 'three';

@Component({
	selector: 'app-scene-graph',
	template: `
		<ngt-group #group>
			<ngts-stars
				[options]="{
					radius: 50,
					depth: 50,
					count: 4000,
					factor: 4,
					saturation: 0.4,
					fade: true,
					speed: 1.5,
				}"
			/>
		</ngt-group>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtsStars],
})
export class SceneGraph {
	private groupRef = viewChild<ElementRef<THREE.Group>>('group');

	constructor() {
		extend({ Group });

		beforeRender(({ delta }) => {
			const group = this.groupRef()?.nativeElement;
			if (group) {
				group.rotation.y += delta * 0.05;
				group.rotation.x += delta * 0.02;
			}
		});
	}
}
