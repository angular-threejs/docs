import { ChangeDetectionStrategy, Component, ElementRef, inject, signal } from '@angular/core';
import { PostprocessingWrapper } from '@postprocessing/wrapper.ts';
import { TweakpaneCheckbox, TweakpanePane } from 'angular-three-tweakpane';
import { NgtCanvas, provideNgtRenderer } from 'angular-three/dom';
import { SceneGraph } from './scene-graph';

@Component({
	selector: 'app-effect-group',
	template: `
		<ngt-canvas [camera]="{ position: [0, 0.5, 5.5], fov: 50 }">
			<app-postprocessing-wrapper *canvasContent background="#0a0a14">
				<app-scene-graph [effectsEnabled]="effectsEnabled()" />
			</app-postprocessing-wrapper>
		</ngt-canvas>

		<tweakpane-pane title="Effect Group" [container]="host">
			<tweakpane-checkbox [(value)]="effectsEnabled" label="Effects Enabled" />
		</tweakpane-pane>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'effect-group-demo relative block h-full' },
	imports: [NgtCanvas, PostprocessingWrapper, SceneGraph, TweakpanePane, TweakpaneCheckbox],
})
export default class EffectGroup {
	static clientProviders = [provideNgtRenderer()];

	protected host = inject(ElementRef);
	protected effectsEnabled = signal(true);
}
