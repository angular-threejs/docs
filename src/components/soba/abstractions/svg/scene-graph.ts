import {
	ChangeDetectionStrategy,
	Component,
	computed,
	CUSTOM_ELEMENTS_SCHEMA,
	ElementRef,
	input,
	viewChild,
} from '@angular/core';
import { beforeRender, extend } from 'angular-three';
import { NgtsSVG } from 'angular-three-soba/abstractions';
import * as THREE from 'three';

const ANGULAR_LOGO_SVG = {
	svg: `
		<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 960">
			<polygon
				points="396.6,109.8 130,233.1 155.1,629.5"
				fill="#f0060b"
				stroke="#fda4af"
				stroke-width="14"
				stroke-linejoin="round"
			/>
			<polygon
				points="384.1,539.3 575.2,539.3 479.6,307"
				fill="#e90464"
				stroke="#f9a8d4"
				stroke-width="14"
				stroke-linejoin="round"
			/>
			<polygon
				points="624.9,655.9 334.3,655.9 297.2,745.8 479.6,849.8 662,745.8"
				fill="#cc26d5"
				stroke="#f0abfc"
				stroke-width="14"
				stroke-linejoin="round"
			/>
			<polygon
				points="562.6,109.8 804.1,629.5 829.2,233.1"
				fill="#8514f5"
				stroke="#c4b5fd"
				stroke-width="14"
				stroke-linejoin="round"
			/>
		</svg>
	`,
};

@Component({
	selector: 'app-scene-graph',
	template: `
		<ngt-group #logo>
			<ngts-svg [src]="logoSvg" [options]="svgOptions()" />
		</ngt-group>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtsSVG],
})
export class SceneGraph {
	skipFills = input(false);
	skipStrokes = input(false);
	fillOpacity = input(1);
	strokeOpacity = input(1);
	depth = input<'renderOrder' | 'offset'>('renderOrder');

	protected readonly logoSvg = ANGULAR_LOGO_SVG;

	private logoRef = viewChild.required<ElementRef<THREE.Group>>('logo');

	protected svgOptions = computed(() => ({
		position: [-1.727, 1.727, 0] as [number, number, number],
		scale: [0.0036, 0.0036, 1] as [number, number, number],
		skipFills: this.skipFills(),
		skipStrokes: this.skipStrokes(),
		fillOpacity: this.fillOpacity(),
		strokeOpacity: this.strokeOpacity(),
		depth: this.depth(),
	}));

	constructor() {
		extend({ Group: THREE.Group });

		beforeRender(({ clock }) => {
			const group = this.logoRef().nativeElement;
			group.rotation.y = Math.sin(clock.elapsedTime * 0.65) * 0.35;
		});
	}
}
