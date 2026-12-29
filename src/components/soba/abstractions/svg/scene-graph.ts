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

const ANGULAR_THREE_EMBLEM_SVG = {
	svg: `
		<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
			<polygon
				points="100,12 178,56 178,144 100,188 22,144 22,56"
				fill="#1e293b"
				stroke="#38bdf8"
				stroke-width="5"
				stroke-linejoin="round"
			/>
			<polygon
				points="100,28 164,64 164,136 100,172 36,136 36,64"
				fill="#be123c"
				stroke="#fda4af"
				stroke-width="3.5"
				stroke-linejoin="round"
			/>
			<polygon
				points="100,28 164,64 100,172"
				fill="#9f1239"
				stroke="#fb7185"
				stroke-width="2.5"
				stroke-linejoin="round"
			/>
			<circle
				cx="100"
				cy="100"
				r="54"
				fill="none"
				stroke="#22d3ee"
				stroke-width="3.5"
			/>
			<polygon
				points="100,46 144,136 126,136 116,114 84,114 74,136 56,136"
				fill="#f8fafc"
				stroke="#facc15"
				stroke-width="3"
				stroke-linejoin="round"
			/>
			<polygon
				points="100,72 110,98 90,98"
				fill="#0f172a"
				stroke="#38bdf8"
				stroke-width="2.5"
				stroke-linejoin="round"
			/>
		</svg>
	`,
};

@Component({
	selector: 'app-scene-graph',
	template: `
		<ngt-group #emblem>
			<ngts-svg [src]="emblemSvg" [options]="svgOptions()" />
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

	protected readonly emblemSvg = ANGULAR_THREE_EMBLEM_SVG;

	private emblemRef = viewChild.required<ElementRef<THREE.Group>>('emblem');

	protected svgOptions = computed(() => ({
		position: [-1.5, 1.5, 0] as [number, number, number],
		scale: 0.015,
		skipFills: this.skipFills(),
		skipStrokes: this.skipStrokes(),
		fillOpacity: this.fillOpacity(),
		strokeOpacity: this.strokeOpacity(),
		depth: this.depth(),
	}));

	constructor() {
		extend({ Group: THREE.Group });

		beforeRender(({ clock }) => {
			const group = this.emblemRef().nativeElement;
			group.rotation.y = Math.sin(clock.elapsedTime * 0.65) * 0.35;
		});
	}
}
