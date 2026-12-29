import { ChangeDetectionStrategy, Component, ElementRef, inject, signal } from '@angular/core';
import { SobaWrapper } from '@soba/wrapper.ts';
import { TweakpaneCheckbox, TweakpanePane } from 'angular-three-tweakpane';
import { NgtCanvas, provideNgtRenderer } from 'angular-three/dom';
import { SceneGraph } from './scene-graph';

@Component({
	selector: 'app-mesh-bounds',
	template: `
		<ngt-canvas [camera]="{ position: [0, 0, 5.5], fov: 50 }">
			<app-soba-wrapper *canvasContent [grid]="false" background="#0d1117">
				<app-scene-graph [useMeshBounds]="useMeshBounds()" [showBounds]="showBounds()" />
			</app-soba-wrapper>
		</ngt-canvas>

		<div
			class="pointer-events-none absolute bottom-3 left-3 rounded bg-black/70 px-3 py-1.5 font-mono text-xs text-slate-200 backdrop-blur-sm"
		>
			raycast: {{ useMeshBounds() ? 'meshBounds (bounding sphere)' : 'default (per-triangle)' }}
		</div>

		<tweakpane-pane title="meshBounds" [container]="host">
			<tweakpane-checkbox [(value)]="useMeshBounds" label="useMeshBounds" />
			<tweakpane-checkbox [(value)]="showBounds" label="showBounds" />
		</tweakpane-pane>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'mesh-bounds-demo relative block h-full' },
	imports: [NgtCanvas, SobaWrapper, SceneGraph, TweakpanePane, TweakpaneCheckbox],
})
export default class MeshBounds {
	static clientProviders = [provideNgtRenderer()];

	protected host = inject(ElementRef);
	protected useMeshBounds = signal(true);
	protected showBounds = signal(true);
}
