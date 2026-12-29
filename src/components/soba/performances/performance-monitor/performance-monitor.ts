import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { SobaWrapper } from '@soba/wrapper.ts';
import type { NgtsPerformanceMonitorState } from 'angular-three-soba/performances';
import { NgtCanvas, provideNgtRenderer } from 'angular-three/dom';
import { SceneGraph } from './scene-graph';

@Component({
	selector: 'app-performance-monitor',
	template: `
		<ngt-canvas [camera]="{ position: [0, 0, 5], fov: 50 }">
			<app-soba-wrapper *canvasContent [grid]="false" background="#0d1117">
				<app-scene-graph (stateChange)="perfState.set($event)" />
			</app-soba-wrapper>
		</ngt-canvas>

		<div
			class="pointer-events-none absolute top-3 left-3 rounded bg-black/70 px-3 py-2 font-mono text-xs text-slate-200 backdrop-blur-sm"
		>
			<div>fps: {{ fps() }}</div>
			<div>refreshrate: {{ refreshrate() }} Hz</div>
			<div>factor: {{ factor() }}</div>
			<div>segments: {{ segments() }}</div>
		</div>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'performance-monitor-demo relative block h-full' },
	imports: [NgtCanvas, SobaWrapper, SceneGraph],
})
export default class PerformanceMonitor {
	static clientProviders = [provideNgtRenderer()];

	protected perfState = signal<NgtsPerformanceMonitorState | null>(null);

	protected fps = computed(() => this.perfState()?.fps ?? 0);
	protected refreshrate = computed(() => this.perfState()?.refreshrate ?? 0);
	protected factor = computed(() => (this.perfState()?.factor ?? 0.5).toFixed(2));
	protected segments = computed(() => {
		const f = this.perfState()?.factor ?? 0.5;
		return `${Math.round(32 + f * 160)} x ${Math.round(8 + f * 24)}`;
	});
}
