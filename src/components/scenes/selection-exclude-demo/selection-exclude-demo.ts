import {
	ChangeDetectionStrategy,
	Component,
	CUSTOM_ELEMENTS_SCHEMA,
	ElementRef,
	inject,
	input,
	signal,
	viewChild,
} from '@angular/core';
import { beforeRender, extend, NgtArgs, NgtSelection, NgtSelectionApi } from 'angular-three';
import { NgtpEffectComposer, NgtpSelectiveBloom } from 'angular-three-postprocessing';
import { TweakpaneCheckbox, TweakpanePane } from 'angular-three-tweakpane';
import { NgtCanvas, provideNgtRenderer } from 'angular-three/dom';
import * as THREE from 'three';

@Component({
	selector: 'app-selection-exclude-scene',
	template: `
		<ngt-color *args="['#0e1117']" attach="background" />

		<ngt-ambient-light #ambient [intensity]="Math.PI * 0.5" />
		<ngt-directional-light #dir [position]="[4, 6, 5]" [intensity]="Math.PI" />

		<ngt-group select>
			<!-- Always selected by the outer group -->
			<ngt-mesh #box [position.x]="-2">
				<ngt-box-geometry *args="[1.1, 1.1, 1.1]" />
				<ngt-mesh-standard-material color="#38bdf8" emissive="#0ea5e9" [emissiveIntensity]="0.8" />
			</ngt-mesh>

			<!-- Excluded subtree -->
			<ngt-group [selectExclude]="excludeSubtree()">
				<ngt-mesh #sphere>
					<ngt-sphere-geometry *args="[0.7, 32, 32]" />
					<ngt-mesh-standard-material color="#f43f5e" emissive="#e11d48" [emissiveIntensity]="0.8" />
				</ngt-mesh>

				<!-- Nested opt-back-in inside the excluded group -->
				<ngt-mesh #knot [select]="optBackIn()" [position.x]="2">
					<ngt-torus-knot-geometry *args="[0.5, 0.18, 96, 16]" />
					<ngt-mesh-standard-material color="#a855f7" emissive="#9333ea" [emissiveIntensity]="0.8" />
				</ngt-mesh>
			</ngt-group>
		</ngt-group>

		<ngtp-effect-composer>
			<ngtp-selective-bloom
				[lights]="[ambient, dir]"
				[options]="{ intensity: 3.5, luminanceThreshold: 0.1, luminanceSmoothing: 0.05 }"
			/>
		</ngtp-effect-composer>
	`,
	hostDirectives: [NgtSelectionApi],
	imports: [NgtArgs, NgtSelection, NgtpEffectComposer, NgtpSelectiveBloom],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
class SelectionExcludeScene {
	protected readonly Math = Math;

	excludeSubtree = input(true);
	optBackIn = input(true);

	private boxRef = viewChild.required<ElementRef<THREE.Mesh>>('box');
	private knotRef = viewChild.required<ElementRef<THREE.Mesh>>('knot');

	constructor() {
		extend(THREE);

		beforeRender(({ delta }) => {
			this.boxRef().nativeElement.rotation.y += delta * 0.5;
			this.boxRef().nativeElement.rotation.x += delta * 0.3;
			this.knotRef().nativeElement.rotation.y -= delta * 0.6;
			this.knotRef().nativeElement.rotation.x += delta * 0.35;
		});
	}
}

@Component({
	selector: 'app-selection-exclude-demo',
	template: `
		<ngt-canvas [camera]="{ position: [0, 0.6, 5.5], fov: 45 }">
			<app-selection-exclude-scene *canvasContent [excludeSubtree]="excludeSubtree()" [optBackIn]="optBackIn()" />
		</ngt-canvas>

		<tweakpane-pane title="NgtSelection" [container]="host">
			<tweakpane-checkbox [(value)]="excludeSubtree" label="selectExclude" />
			<tweakpane-checkbox [(value)]="optBackIn" label="nested select" />
		</tweakpane-pane>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'selection-exclude-demo relative block h-full' },
	imports: [NgtCanvas, SelectionExcludeScene, TweakpanePane, TweakpaneCheckbox],
})
export default class SelectionExcludeDemo {
	static clientProviders = [provideNgtRenderer()];

	protected host = inject(ElementRef);
	protected excludeSubtree = signal(true);
	protected optBackIn = signal(true);
}
