import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SobaWrapper } from '@soba/wrapper.ts';
import { NgtCanvas, provideNgtRenderer } from 'angular-three/dom';
import { SceneGraph } from './scene-graph';

@Component({
	selector: 'app-trail',
	template: `
		<ngt-canvas [camera]="{ position: [0, 1.5, 6], fov: 50 }">
			<app-soba-wrapper *canvasContent [grid]="false" background="#0a0a14">
				<app-scene-graph />
			</app-soba-wrapper>
		</ngt-canvas>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'trail-demo relative block h-full' },
	imports: [NgtCanvas, SobaWrapper, SceneGraph],
})
export default class Trail {
	static clientProviders = [provideNgtRenderer()];
}
