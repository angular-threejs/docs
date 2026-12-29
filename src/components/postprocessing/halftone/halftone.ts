import { ChangeDetectionStrategy, Component, ElementRef, inject, signal } from '@angular/core';
import { PostprocessingWrapper } from '@postprocessing/wrapper.ts';
import { HalftoneShape } from 'angular-three-postprocessing';
import { TweakpaneCheckbox, TweakpaneList, TweakpaneNumber, TweakpanePane } from 'angular-three-tweakpane';
import { NgtCanvas, provideNgtRenderer } from 'angular-three/dom';
import { SceneGraph } from './scene-graph';

@Component({
	selector: 'app-halftone',
	template: `
		<ngt-canvas [camera]="{ position: [0, 1.2, 5.4], fov: 50 }">
			<app-postprocessing-wrapper *canvasContent background="#18122b">
				<app-scene-graph
					[shape]="shape()"
					[radius]="radius()"
					[scatter]="scatter()"
					[greyscale]="greyscale()"
				/>
			</app-postprocessing-wrapper>
		</ngt-canvas>

		<tweakpane-pane title="Halftone" [container]="host">
			<tweakpane-list [(value)]="shape" label="shape" [options]="shapeOptions" />
			<tweakpane-number [(value)]="radius" label="radius" [params]="{ min: 1, max: 16, step: 0.5 }" />
			<tweakpane-number [(value)]="scatter" label="scatter" [params]="{ min: 0, max: 1, step: 0.05 }" />
			<tweakpane-checkbox [(value)]="greyscale" label="greyscale" />
		</tweakpane-pane>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'halftone-demo relative block h-full' },
	imports: [
		NgtCanvas,
		PostprocessingWrapper,
		SceneGraph,
		TweakpanePane,
		TweakpaneList,
		TweakpaneNumber,
		TweakpaneCheckbox,
	],
})
export default class Halftone {
	static clientProviders = [provideNgtRenderer()];

	protected host = inject(ElementRef);
	protected shape = signal(HalftoneShape.Dot);
	protected radius = signal(4);
	protected scatter = signal(0);
	protected greyscale = signal(false);

	protected readonly shapeOptions = {
		Dot: HalftoneShape.Dot,
		Ellipse: HalftoneShape.Ellipse,
		Line: HalftoneShape.Line,
		Square: HalftoneShape.Square,
	};
}
