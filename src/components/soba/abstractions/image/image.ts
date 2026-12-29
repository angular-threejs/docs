import { ChangeDetectionStrategy, Component, ElementRef, inject, signal } from '@angular/core';
import { SobaWrapper } from '@soba/wrapper.ts';
import { TweakpaneNumber, TweakpanePane } from 'angular-three-tweakpane';
import { NgtCanvas, provideNgtRenderer } from 'angular-three/dom';
import { SceneGraph } from './scene-graph';

@Component({
	selector: 'app-soba-image',
	template: `
		<ngt-canvas [camera]="{ position: [0, 0, 4.6], fov: 50 }">
			<app-soba-wrapper *canvasContent background="#0f172a" [grid]="false">
				<app-scene-graph
					[zoom]="zoom()"
					[radius]="radius()"
					[grayscale]="grayscale()"
					[opacity]="opacity()"
					[scale]="[scaleX(), scaleY()]"
				/>
			</app-soba-wrapper>
		</ngt-canvas>

		<tweakpane-pane title="NgtsImage" [container]="host">
			<tweakpane-number [(value)]="zoom" label="zoom" [params]="{ min: 1, max: 3, step: 0.05 }" />
			<tweakpane-number [(value)]="radius" label="radius" [params]="{ min: 0, max: 1, step: 0.02 }" />
			<tweakpane-number [(value)]="grayscale" label="grayscale" [params]="{ min: 0, max: 1, step: 0.02 }" />
			<tweakpane-number [(value)]="opacity" label="opacity" [params]="{ min: 0.1, max: 1, step: 0.02 }" />
			<tweakpane-number [(value)]="scaleX" label="scale X" [params]="{ min: 1, max: 4, step: 0.1 }" />
			<tweakpane-number [(value)]="scaleY" label="scale Y" [params]="{ min: 1, max: 3, step: 0.1 }" />
		</tweakpane-pane>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'image-demo relative block h-full' },
	imports: [NgtCanvas, SobaWrapper, SceneGraph, TweakpanePane, TweakpaneNumber],
})
export default class Image {
	static clientProviders = [provideNgtRenderer()];

	protected host = inject(ElementRef);

	protected zoom = signal(1);
	protected radius = signal(0.18);
	protected grayscale = signal(0);
	protected opacity = signal(1);
	protected scaleX = signal(3.2);
	protected scaleY = signal(2);
}
