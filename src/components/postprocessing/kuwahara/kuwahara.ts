import { ChangeDetectionStrategy, Component, ElementRef, inject, signal } from '@angular/core';
import { PostprocessingWrapper } from '@postprocessing/wrapper.ts';
import { TweakpaneNumber, TweakpanePane } from 'angular-three-tweakpane';
import { NgtCanvas, provideNgtRenderer } from 'angular-three/dom';
import { SceneGraph } from './scene-graph';

@Component({
	selector: 'app-kuwahara',
	template: `
		<ngt-canvas [camera]="{ position: [0, 1.2, 5.4], fov: 50 }">
			<app-postprocessing-wrapper *canvasContent background="#1e1b4b">
				<app-scene-graph [radius]="radius()" [sectorCount]="sectorCount()" />
			</app-postprocessing-wrapper>
		</ngt-canvas>

		<tweakpane-pane title="Kuwahara" [container]="host">
			<tweakpane-number [(value)]="radius" label="radius" [params]="{ min: 1, max: 12, step: 1 }" />
			<tweakpane-number [(value)]="sectorCount" label="sectorCount" [params]="{ min: 2, max: 8, step: 1 }" />
		</tweakpane-pane>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'kuwahara-demo relative block h-full' },
	imports: [NgtCanvas, PostprocessingWrapper, SceneGraph, TweakpanePane, TweakpaneNumber],
})
export default class Kuwahara {
	static clientProviders = [provideNgtRenderer()];

	protected host = inject(ElementRef);
	protected radius = signal(5);
	protected sectorCount = signal(8);
}
