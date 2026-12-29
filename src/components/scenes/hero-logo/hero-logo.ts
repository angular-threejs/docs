import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { NgtCanvas, provideNgtRenderer } from 'angular-three/dom';
import { HeroLogoSceneGraph } from './scene-graph';

@Component({
	selector: 'app-hero-logo',
	template: `
		<ngt-canvas
			[camera]="{ position: [0, 0, 5.4], fov: 38 }"
			[dpr]="[1, 2]"
			[gl]="{ alpha: true, antialias: true }"
		>
			<app-hero-logo-scene-graph *canvasContent (rendered)="ready.set(true)" (contextLost)="ready.set(false)" />
		</ngt-canvas>
	`,
	imports: [NgtCanvas, HeroLogoSceneGraph],
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: {
		class: 'block h-full w-full',
		'[attr.data-webgl-ready]': 'ready() ? "" : null',
	},
})
export default class HeroLogoScene {
	static clientProviders = [provideNgtRenderer()];

	protected readonly ready = signal(false);
}
