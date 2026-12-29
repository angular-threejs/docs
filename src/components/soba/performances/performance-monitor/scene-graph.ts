import {
	ChangeDetectionStrategy,
	Component,
	computed,
	CUSTOM_ELEMENTS_SCHEMA,
	effect,
	ElementRef,
	output,
	viewChild,
} from '@angular/core';
import { beforeRender, NgtArgs } from 'angular-three';
import {
	injectPerformanceMonitor,
	NgtsPerformanceMonitor,
	type NgtsPerformanceMonitorState,
} from 'angular-three-soba/performances';
import * as THREE from 'three';

@Component({
	selector: 'app-adaptive-torus',
	template: `
		<ngt-group #group>
			<ngt-mesh>
				<ngt-torus-knot-geometry *args="[1.1, 0.35, tubularSegments(), radialSegments()]" />
				<ngt-mesh-standard-material color="#6366f1" [metalness]="0.35" [roughness]="0.3" />
			</ngt-mesh>
			<ngt-mesh [scale]="1.01">
				<ngt-torus-knot-geometry *args="[1.1, 0.35, tubularSegments(), radialSegments()]" />
				<ngt-mesh-basic-material wireframe transparent [opacity]="0.25" color="#e2e8f0" />
			</ngt-mesh>
		</ngt-group>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtArgs],
})
class AdaptiveTorus {
	stateChange = output<NgtsPerformanceMonitorState>();

	private groupRef = viewChild<ElementRef<THREE.Group>>('group');

	// injectPerformanceMonitor must run in a child component inside <ngts-performance-monitor>
	private perf = injectPerformanceMonitor();

	protected tubularSegments = computed(() => Math.round(32 + this.perf.factor() * 160));
	protected radialSegments = computed(() => Math.round(8 + this.perf.factor() * 24));

	constructor() {
		effect(() => {
			this.stateChange.emit(this.perf.state());
		});

		beforeRender(({ delta }) => {
			const group = this.groupRef()?.nativeElement;
			if (group) {
				group.rotation.x += delta * 0.25;
				group.rotation.y += delta * 0.4;
			}
		});
	}
}

@Component({
	selector: 'app-scene-graph',
	template: `
		<ngts-performance-monitor [options]="{ ms: 250, iterations: 4, step: 0.1 }">
			<app-adaptive-torus (stateChange)="stateChange.emit($event)" />
		</ngts-performance-monitor>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtsPerformanceMonitor, AdaptiveTorus],
})
export class SceneGraph {
	stateChange = output<NgtsPerformanceMonitorState>();
}
