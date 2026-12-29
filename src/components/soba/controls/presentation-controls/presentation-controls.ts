import { ChangeDetectionStrategy, Component, ElementRef, inject, signal } from '@angular/core';
import { SobaWrapper } from '@soba/wrapper.ts';
import { TweakpaneCheckbox, TweakpaneNumber, TweakpanePane } from 'angular-three-tweakpane';
import { NgtCanvas, provideNgtRenderer } from 'angular-three/dom';
import { SceneGraph } from './scene-graph';

@Component({
	selector: 'app-presentation-controls',
	template: `
		<ngt-canvas [camera]="{ position: [0, 0.35, 5.6], fov: 45 }">
			<app-soba-wrapper *canvasContent [controls]="null" [grid]="false" background="#0d1117">
				<app-scene-graph [snap]="snap()" [damping]="damping()" [speed]="speed()" [global]="global()" />
			</app-soba-wrapper>
		</ngt-canvas>

		<tweakpane-pane title="PresentationControls" [container]="host">
			<tweakpane-checkbox [(value)]="snap" label="snap" />
			<tweakpane-number [(value)]="damping" label="damping" [params]="{ min: 0.05, max: 1, step: 0.05 }" />
			<tweakpane-number [(value)]="speed" label="speed" [params]="{ min: 0.5, max: 3, step: 0.1 }" />
			<tweakpane-checkbox [(value)]="global" label="global" />
		</tweakpane-pane>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'presentation-controls-demo relative block h-full' },
	imports: [NgtCanvas, SobaWrapper, SceneGraph, TweakpanePane, TweakpaneCheckbox, TweakpaneNumber],
})
export default class PresentationControls {
	static clientProviders = [provideNgtRenderer()];

	protected host = inject(ElementRef);
	protected snap = signal(true);
	protected damping = signal(0.25);
	protected speed = signal(1.5);
	protected global = signal(false);
}
