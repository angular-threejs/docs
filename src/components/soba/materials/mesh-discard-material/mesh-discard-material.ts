import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SobaWrapper } from '@soba/wrapper.ts';
import { NgtCanvas, provideNgtRenderer } from 'angular-three/dom';
import { SceneGraph } from './scene-graph';

@Component({
	selector: 'app-mesh-discard-material',
	template: `
		<ngt-canvas [camera]="{ position: [0, 1.5, 4.5], fov: 50 }">
			<app-soba-wrapper *canvasContent background="#111827">
				<app-scene-graph />
			</app-soba-wrapper>
		</ngt-canvas>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'mesh-discard-material-demo relative block h-full' },
	imports: [NgtCanvas, SobaWrapper, SceneGraph],
})
export default class MeshDiscardMaterial {
	static clientProviders = [provideNgtRenderer()];
}
