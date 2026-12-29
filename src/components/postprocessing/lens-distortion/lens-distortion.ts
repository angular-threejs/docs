import { ChangeDetectionStrategy, Component, ElementRef, inject, signal } from '@angular/core';
import { PostprocessingWrapper } from '@postprocessing/wrapper.ts';
import { TweakpaneNumber, TweakpanePane } from 'angular-three-tweakpane';
import { NgtCanvas, provideNgtRenderer } from 'angular-three/dom';
import { SceneGraph } from './scene-graph';

@Component({
	selector: 'app-lens-distortion',
	template: `
		<ngt-canvas [camera]="{ position: [0, 1.5, 5.5], fov: 50 }">
			<app-postprocessing-wrapper *canvasContent background="#090d16">
				<app-scene-graph
					[distortionX]="distortionX()"
					[distortionY]="distortionY()"
					[focalLength]="focalLength()"
					[skew]="skew()"
				/>
			</app-postprocessing-wrapper>
		</ngt-canvas>

		<tweakpane-pane title="Lens Distortion" [container]="host">
			<tweakpane-number
				[(value)]="distortionX"
				label="distortion X"
				[params]="{ min: -0.5, max: 0.5, step: 0.02 }"
			/>
			<tweakpane-number
				[(value)]="distortionY"
				label="distortion Y"
				[params]="{ min: -0.5, max: 0.5, step: 0.02 }"
			/>
			<tweakpane-number
				[(value)]="focalLength"
				label="focalLength"
				[params]="{ min: 0.5, max: 1.5, step: 0.05 }"
			/>
			<tweakpane-number [(value)]="skew" label="skew" [params]="{ min: -0.5, max: 0.5, step: 0.02 }" />
		</tweakpane-pane>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'lens-distortion-demo relative block h-full' },
	imports: [NgtCanvas, PostprocessingWrapper, SceneGraph, TweakpanePane, TweakpaneNumber],
})
export default class LensDistortion {
	static clientProviders = [provideNgtRenderer()];

	protected host = inject(ElementRef);
	protected distortionX = signal(0.2);
	protected distortionY = signal(0.2);
	protected focalLength = signal(1);
	protected skew = signal(0);
}
