import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { SobaWrapper } from '@soba/wrapper.ts';
import { NgtCanvas, provideNgtRenderer } from 'angular-three/dom';
import { SceneGraph } from './scene-graph';

@Component({
	selector: 'app-cursor',
	template: `
		<ngt-canvas [camera]="{ position: [0, 0, 5], fov: 45 }">
			<app-soba-wrapper *canvasContent [grid]="false" [controls]="null" background="#0d1117">
				<app-scene-graph (stackChange)="stackLabel.set($event)" />
			</app-soba-wrapper>
		</ngt-canvas>

		<div
			class="pointer-events-none absolute bottom-3 left-3 rounded bg-black/70 px-3 py-1.5 font-mono text-xs text-slate-200 backdrop-blur-sm"
		>
			<div>stack: {{ stackLabel() }}</div>
			<div class="text-slate-400">hover outer plate (grab) -> inner badge (crosshair) -> back out</div>
		</div>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'cursor-demo relative block h-full' },
	imports: [NgtCanvas, SobaWrapper, SceneGraph],
})
export default class Cursor {
	static clientProviders = [provideNgtRenderer()];

	protected stackLabel = signal('default');
}
