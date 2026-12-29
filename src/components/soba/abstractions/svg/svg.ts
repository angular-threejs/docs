import { ChangeDetectionStrategy, Component, ElementRef, inject, signal } from '@angular/core';
import { SobaWrapper } from '@soba/wrapper.ts';
import { TweakpaneCheckbox, TweakpaneList, TweakpaneNumber, TweakpanePane } from 'angular-three-tweakpane';
import { NgtCanvas, provideNgtRenderer } from 'angular-three/dom';
import { SceneGraph } from './scene-graph';

@Component({
	selector: 'app-soba-svg',
	template: `
		<ngt-canvas [camera]="{ position: [0, 0, 4.8], fov: 45 }">
			<app-soba-wrapper *canvasContent background="#111318" [grid]="false">
				<app-scene-graph
					[skipFills]="skipFills()"
					[skipStrokes]="skipStrokes()"
					[fillOpacity]="fillOpacity()"
					[strokeOpacity]="strokeOpacity()"
					[depth]="depth()"
				/>
			</app-soba-wrapper>
		</ngt-canvas>

		<tweakpane-pane title="NgtsSVG" [container]="host">
			<tweakpane-checkbox [(value)]="skipFills" label="skipFills" />
			<tweakpane-checkbox [(value)]="skipStrokes" label="skipStrokes" />
			<tweakpane-number [(value)]="fillOpacity" label="fillOpacity" [params]="{ min: 0, max: 1, step: 0.05 }" />
			<tweakpane-number
				[(value)]="strokeOpacity"
				label="strokeOpacity"
				[params]="{ min: 0, max: 1, step: 0.05 }"
			/>
			<tweakpane-list [(value)]="depth" label="depth" [options]="depthOptions" />
		</tweakpane-pane>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'svg-demo relative block h-full' },
	imports: [NgtCanvas, SobaWrapper, SceneGraph, TweakpanePane, TweakpaneCheckbox, TweakpaneNumber, TweakpaneList],
})
export default class Svg {
	static clientProviders = [provideNgtRenderer()];

	protected host = inject(ElementRef);

	protected skipFills = signal(false);
	protected skipStrokes = signal(false);
	protected fillOpacity = signal(1);
	protected strokeOpacity = signal(1);
	protected depth = signal<'renderOrder' | 'offset'>('renderOrder');
	protected readonly depthOptions: Array<'renderOrder' | 'offset'> = ['renderOrder', 'offset'];
}
