import { ChangeDetectionStrategy, Component, ElementRef, inject, signal } from '@angular/core';
import { SobaWrapper } from '@soba/wrapper.ts';
import { TweakpaneNumber, TweakpanePane } from 'angular-three-tweakpane';
import { NgtCanvas, provideNgtRenderer } from 'angular-three/dom';
import { SceneGraph } from './scene-graph';

@Component({
	selector: 'app-soba-rounded-box-geometry',
	template: `
		<ngt-canvas [camera]="{ position: [4.2, 3.4, 4.8], fov: 50 }">
			<app-soba-wrapper *canvasContent background="#0f172a">
				<app-scene-graph [radius]="radius()" [smoothness]="smoothness()" [bevelSegments]="bevelSegments()" />
			</app-soba-wrapper>
		</ngt-canvas>

		<tweakpane-pane title="RoundedBoxGeometry" [container]="host">
			<tweakpane-number [(value)]="radius" label="radius" [params]="{ min: 0, max: 0.45, step: 0.01 }" />
			<tweakpane-number [(value)]="smoothness" label="smoothness" [params]="{ min: 1, max: 8, step: 1 }" />
			<tweakpane-number [(value)]="bevelSegments" label="bevelSegments" [params]="{ min: 1, max: 8, step: 1 }" />
		</tweakpane-pane>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'rounded-box-geometry-demo relative block h-full' },
	imports: [NgtCanvas, SobaWrapper, SceneGraph, TweakpanePane, TweakpaneNumber],
})
export default class RoundedBoxGeometry {
	static clientProviders = [provideNgtRenderer()];

	protected host = inject(ElementRef);

	protected radius = signal(0.14);
	protected smoothness = signal(4);
	protected bevelSegments = signal(4);
}
