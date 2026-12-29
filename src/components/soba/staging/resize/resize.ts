import { ChangeDetectionStrategy, Component, computed, ElementRef, inject, signal } from '@angular/core';
import { SobaWrapper } from '@soba/wrapper.ts';
import type { NgtsResizeState } from 'angular-three-soba/staging';
import { TweakpaneCheckbox, TweakpaneNumber, TweakpanePane } from 'angular-three-tweakpane';
import { NgtCanvas, provideNgtRenderer } from 'angular-three/dom';
import { SceneGraph } from './scene-graph';

@Component({
	selector: 'app-resize',
	template: `
		<ngt-canvas [camera]="{ position: [4.2, 3, 5.2], fov: 45 }">
			<app-soba-wrapper *canvasContent background="#0d1117" [grid]="false">
				<app-scene-graph [into]="into()" [center]="center()" (resized)="resizeState.set($event)" />
			</app-soba-wrapper>
		</ngt-canvas>

		<div
			class="pointer-events-none absolute bottom-3 left-3 rounded bg-black/70 px-3 py-1.5 font-mono text-xs text-slate-200 backdrop-blur-sm"
		>
			<div>scale: {{ formattedScale() }}</div>
			<div>source: {{ formattedSize() }}</div>
		</div>

		<tweakpane-pane title="Resize" [container]="host">
			<tweakpane-number [(value)]="into" label="into" [params]="{ min: 0.75, max: 3, step: 0.25 }" />
			<tweakpane-checkbox [(value)]="center" label="center" />
		</tweakpane-pane>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'resize-demo relative block h-full' },
	imports: [NgtCanvas, SobaWrapper, SceneGraph, TweakpanePane, TweakpaneNumber, TweakpaneCheckbox],
})
export default class Resize {
	static clientProviders = [provideNgtRenderer()];

	protected host = inject(ElementRef);
	protected into = signal(2);
	protected center = signal(true);
	protected resizeState = signal<NgtsResizeState | null>(null);

	protected formattedScale = computed(() => {
		const state = this.resizeState();
		return state ? `${state.scale.toFixed(3)}x` : '—';
	});

	protected formattedSize = computed(() => {
		const state = this.resizeState();
		if (!state) return '—';
		const { x, y, z } = state.size;
		return `${x.toFixed(2)} x ${y.toFixed(2)} x ${z.toFixed(2)}`;
	});
}
