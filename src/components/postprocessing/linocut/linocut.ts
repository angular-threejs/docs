import { ChangeDetectionStrategy, Component, ElementRef, inject, signal } from '@angular/core';
import { PostprocessingWrapper } from '@postprocessing/wrapper.ts';
import { TweakpaneNumber, TweakpanePane } from 'angular-three-tweakpane';
import { NgtCanvas, provideNgtRenderer } from 'angular-three/dom';
import { SceneGraph } from './scene-graph';

@Component({
	selector: 'app-linocut',
	template: `
		<ngt-canvas [camera]="{ position: [0, 1.2, 5.2], fov: 50 }">
			<app-postprocessing-wrapper *canvasContent background="#18181b">
				<app-scene-graph [scale]="scale()" [noiseScale]="noiseScale()" [rotation]="rotation()" />
			</app-postprocessing-wrapper>
		</ngt-canvas>

		<tweakpane-pane title="Linocut" [container]="host">
			<tweakpane-number [(value)]="scale" label="scale" [params]="{ min: 0.1, max: 1, step: 0.05 }" />
			<tweakpane-number [(value)]="noiseScale" label="noiseScale" [params]="{ min: 0, max: 1, step: 0.05 }" />
			<tweakpane-number [(value)]="rotation" label="rotation" [params]="{ min: -3.14, max: 3.14, step: 0.05 }" />
		</tweakpane-pane>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'linocut-demo relative block h-full' },
	imports: [NgtCanvas, PostprocessingWrapper, SceneGraph, TweakpanePane, TweakpaneNumber],
})
export default class Linocut {
	static clientProviders = [provideNgtRenderer()];

	protected host = inject(ElementRef);
	protected scale = signal(0.85);
	protected noiseScale = signal(0.15);
	protected rotation = signal(0);
}
