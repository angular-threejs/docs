import { ChangeDetectionStrategy, Component, ElementRef, inject, signal } from '@angular/core';
import { PostprocessingWrapper } from '@postprocessing/wrapper.ts';
import { TweakpaneNumber, TweakpanePane } from 'angular-three-tweakpane';
import { NgtCanvas, provideNgtRenderer } from 'angular-three/dom';
import { SceneGraph } from './scene-graph';

@Component({
	selector: 'app-sharpness',
	template: `
		<ngt-canvas [camera]="{ position: [0, 1.2, 5.2], fov: 50 }">
			<app-postprocessing-wrapper *canvasContent background="#0c1220">
				<app-scene-graph [sharpness]="sharpness()" [radius]="radius()" />
			</app-postprocessing-wrapper>
		</ngt-canvas>

		<tweakpane-pane title="Sharpness" [container]="host">
			<tweakpane-number [(value)]="sharpness" label="sharpness" [params]="{ min: 0, max: 4, step: 0.1 }" />
			<tweakpane-number [(value)]="radius" label="radius" [params]="{ min: 0.5, max: 4, step: 0.25 }" />
		</tweakpane-pane>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'sharpness-demo relative block h-full' },
	imports: [NgtCanvas, PostprocessingWrapper, SceneGraph, TweakpanePane, TweakpaneNumber],
})
export default class Sharpness {
	static clientProviders = [provideNgtRenderer()];

	protected host = inject(ElementRef);
	protected sharpness = signal(1.5);
	protected radius = signal(1);
}
