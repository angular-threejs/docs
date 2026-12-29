import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SobaWrapper } from '@soba/wrapper.ts';
import { NgtCanvas, provideNgtRenderer } from 'angular-three/dom';
import { SceneGraph } from './scene-graph';

@Component({
	selector: 'app-soba-screen-space',
	template: `
		<ngt-canvas [camera]="{ position: [0, 2.2, 6.2], fov: 50 }">
			<app-soba-wrapper *canvasContent background="#0f172a">
				<app-scene-graph />
			</app-soba-wrapper>
		</ngt-canvas>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'screen-space-demo relative block h-full' },
	imports: [NgtCanvas, SobaWrapper, SceneGraph],
})
export default class ScreenSpace {
	static clientProviders = [provideNgtRenderer()];
}
