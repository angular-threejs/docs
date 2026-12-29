import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA, input, output } from '@angular/core';
import { NgtArgs } from 'angular-three';
import { NgtsResize, type NgtsResizeState } from 'angular-three-soba/staging';

@Component({
	selector: 'app-scene-graph',
	template: `
		<!-- wireframe reference cube showing target into bounds -->
		<ngt-mesh>
			<ngt-box-geometry *args="[into(), into(), into()]" />
			<ngt-mesh-basic-material wireframe transparent [opacity]="0.35" color="#38bdf8" />
		</ngt-mesh>

		<!-- asymmetric procedural sculpture scaled uniformly into the target cube -->
		<ngts-resize [options]="{ into: into(), center: center() }" (resize)="resized.emit($event)">
			<ngt-mesh [position]="[1.3, 0.7, -0.35]">
				<ngt-box-geometry *args="[0.9, 3.2, 0.9]" />
				<ngt-mesh-standard-material color="#f97316" [roughness]="0.35" />
			</ngt-mesh>
			<ngt-mesh [position]="[0.15, -0.35, 0.15]">
				<ngt-box-geometry *args="[4.2, 0.65, 1.1]" />
				<ngt-mesh-standard-material color="#6366f1" [roughness]="0.35" />
			</ngt-mesh>
			<ngt-mesh [position]="[-1.2, 1.05, 0.65]">
				<ngt-sphere-geometry *args="[0.7, 24, 24]" />
				<ngt-mesh-standard-material color="#14b8a6" [roughness]="0.3" />
			</ngt-mesh>
		</ngts-resize>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtArgs, NgtsResize],
})
export class SceneGraph {
	into = input(2);
	center = input(true);

	resized = output<NgtsResizeState>();
}
