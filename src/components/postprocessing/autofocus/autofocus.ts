import { ChangeDetectionStrategy, Component, ElementRef, inject, signal } from '@angular/core';
import { PostprocessingWrapper } from '@postprocessing/wrapper.ts';
import { TweakpaneCheckbox, TweakpaneNumber, TweakpanePane } from 'angular-three-tweakpane';
import { NgtCanvas, provideNgtRenderer } from 'angular-three/dom';
import { SceneGraph } from './scene-graph';

@Component({
	selector: 'app-autofocus',
	template: `
		<ngt-canvas [camera]="{ position: [0, 1, 6.5], fov: 50 }">
			<app-postprocessing-wrapper *canvasContent background="#0f172a">
				<app-scene-graph
					[mouse]="mouse()"
					[smoothTime]="smoothTime()"
					[bokehScale]="bokehScale()"
					[debug]="debug()"
				/>
			</app-postprocessing-wrapper>
		</ngt-canvas>

		<tweakpane-pane title="Autofocus" [container]="host">
			<tweakpane-checkbox [(value)]="mouse" label="mouse" />
			<tweakpane-number [(value)]="smoothTime" label="smoothTime" [params]="{ min: 0, max: 1.5, step: 0.05 }" />
			<tweakpane-number [(value)]="bokehScale" label="bokehScale" [params]="{ min: 0, max: 12, step: 0.5 }" />
			<tweakpane-checkbox [(value)]="debug" label="debug" />
		</tweakpane-pane>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'autofocus-demo relative block h-full' },
	imports: [NgtCanvas, PostprocessingWrapper, SceneGraph, TweakpanePane, TweakpaneCheckbox, TweakpaneNumber],
})
export default class Autofocus {
	static clientProviders = [provideNgtRenderer()];

	protected host = inject(ElementRef);
	protected mouse = signal(true);
	protected smoothTime = signal(0.25);
	protected bokehScale = signal(6);
	protected debug = signal(false);
}
