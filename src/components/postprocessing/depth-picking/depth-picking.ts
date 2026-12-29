import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { PostprocessingWrapper } from '@postprocessing/wrapper.ts';
import { NgtCanvas, provideNgtRenderer } from 'angular-three/dom';
import { SceneGraph, type DepthPickInfo } from './scene-graph';

@Component({
	selector: 'app-depth-picking',
	template: `
		<ngt-canvas [camera]="{ position: [0, 1.6, 6], fov: 50 }">
			<app-postprocessing-wrapper *canvasContent background="#0d1117">
				<app-scene-graph (picked)="pickInfo.set($event)" />
			</app-postprocessing-wrapper>
		</ngt-canvas>

		<div
			class="pointer-events-none absolute bottom-3 left-3 rounded-md border border-white/15 bg-black/70 px-3 py-2 font-mono text-xs text-white/90 backdrop-blur-xs"
		>
			<div class="text-[11px] text-white/60">hover or click a mesh (click sky for miss)</div>
			<div class="mt-1">{{ summary() }}</div>
		</div>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'depth-picking-demo relative block h-full' },
	imports: [NgtCanvas, PostprocessingWrapper, SceneGraph],
})
export default class DepthPicking {
	static clientProviders = [provideNgtRenderer()];

	protected pickInfo = signal<DepthPickInfo>({ status: 'idle', depth: null, point: null });

	protected summary = computed(() => {
		const info = this.pickInfo();
		if (info.status === 'idle') return 'world: -- | depth: --';
		const depthText = info.depth !== null ? info.depth.toFixed(4) : 'null';
		if (info.status === 'miss' || !info.point) return `world: miss (false) | depth: ${depthText}`;
		const [x, y, z] = info.point;
		return `world: (${x.toFixed(2)}, ${y.toFixed(2)}, ${z.toFixed(2)}) | depth: ${depthText}`;
	});
}
