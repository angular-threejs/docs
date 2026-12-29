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

		<ngt-ambient-light #ambient [intensity]="Math.PI * 0.45" />
		<ngt-directional-light #dir [position]="[4, 6, 5]" [intensity]="Math.PI * 0.9" />

		<!-- Grounded dark metallic floor & pedestal (outside select so it never blooms) -->
		<ngt-group [position.y]="-1.55">
			<ngt-mesh>
				<ngt-cylinder-geometry *args="[4.5, 4.8, 0.14, 48]" />
				<ngt-mesh-standard-material color="#111827" [metalness]="0.65" [roughness]="0.55" />
			</ngt-mesh>
			<ngt-mesh [position.y]="0.18">
				<ngt-cylinder-geometry *args="[1.55, 1.75, 0.22, 36]" />
				<ngt-mesh-standard-material color="#1e293b" [metalness]="0.7" [roughness]="0.35" />
			</ngt-mesh>
		</ngt-group>

		<!-- Outer reactor assembly — always selected for selective bloom -->
		<ngt-group select>
			<!-- Top glowing cyan plasma flux ring -->
			<ngt-group #topRing [position.y]="1.05">
				<ngt-mesh [rotation.x]="Math.PI / 2">
					<ngt-torus-geometry *args="[1.22, 0.065, 20, 64]" />
					<ngt-mesh-standard-material
						color="#38bdf8"
						emissive="#0ea5e9"
						[emissiveIntensity]="1.2"
						[metalness]="0.4"
						[roughness]="0.25"
					/>
				</ngt-mesh>
				@for (angle of fluxNodeAngles; track angle) {
					<ngt-group [rotation.y]="angle">
						<ngt-mesh [position]="[1.22, 0, 0]">
							<ngt-box-geometry *args="[0.16, 0.12, 0.16]" />
							<ngt-mesh-standard-material
								color="#38bdf8"
								emissive="#0ea5e9"
								[emissiveIntensity]="1.2"
								[metalness]="0.4"
								[roughness]="0.25"
							/>
						</ngt-mesh>
					</ngt-group>
				}
			</ngt-group>

			<!-- Bottom glowing cyan plasma flux ring -->
			<ngt-group #bottomRing [position.y]="-1.05">
				<ngt-mesh [rotation.x]="Math.PI / 2">
					<ngt-torus-geometry *args="[1.22, 0.065, 20, 64]" />
					<ngt-mesh-standard-material
						color="#38bdf8"
						emissive="#0ea5e9"
						[emissiveIntensity]="1.2"
						[metalness]="0.4"
						[roughness]="0.25"
					/>
				</ngt-mesh>
				@for (angle of fluxNodeAngles; track angle) {
					<ngt-group [rotation.y]="angle">
						<ngt-mesh [position]="[1.22, 0, 0]">
							<ngt-box-geometry *args="[0.16, 0.12, 0.16]" />
							<ngt-mesh-standard-material
								color="#38bdf8"
								emissive="#0ea5e9"
								[emissiveIntensity]="1.2"
								[metalness]="0.4"
								[roughness]="0.25"
							/>
						</ngt-mesh>
					</ngt-group>
				}
			</ngt-group>

			<!-- Glowing cyan base emitter ring -->
			<ngt-mesh [position.y]="-1.24" [rotation.x]="Math.PI / 2">
				<ngt-torus-geometry *args="[1.38, 0.045, 16, 64]" />
				<ngt-mesh-standard-material
					color="#38bdf8"
					emissive="#0ea5e9"
					[emissiveIntensity]="1.0"
					[metalness]="0.5"
					[roughness]="0.3"
				/>
			</ngt-mesh>

			<!-- Excluded subtree: 6-ribbed containment cage enclosing the core -->
			<ngt-group [selectExclude]="excludeSubtree()">
				@for (angle of ribAngles; track angle) {
					<ngt-group [rotation.y]="angle">
						<ngt-mesh [position]="[1.08, 0, 0]">
							<ngt-box-geometry *args="[0.09, 1.56, 0.14]" />
							<ngt-mesh-standard-material
								color="#fb7185"
								emissive="#e11d48"
								[emissiveIntensity]="0.75"
								[metalness]="0.45"
								[roughness]="0.3"
							/>
						</ngt-mesh>
					</ngt-group>
				}

				<!-- Upper collar ring -->
				<ngt-mesh [position.y]="0.72" [rotation.x]="Math.PI / 2">
					<ngt-torus-geometry *args="[1.08, 0.06, 16, 48]" />
					<ngt-mesh-standard-material
						color="#fb7185"
						emissive="#e11d48"
						[emissiveIntensity]="0.75"
						[metalness]="0.45"
						[roughness]="0.3"
					/>
				</ngt-mesh>

				<!-- Lower collar ring -->
				<ngt-mesh [position.y]="-0.72" [rotation.x]="Math.PI / 2">
					<ngt-torus-geometry *args="[1.08, 0.06, 16, 48]" />
					<ngt-mesh-standard-material
						color="#fb7185"
						emissive="#e11d48"
						[emissiveIntensity]="0.75"
						[metalness]="0.45"
						[roughness]="0.3"
					/>
				</ngt-mesh>

				<!-- Nested opt-back-in inside the excluded containment cage: tumbling faceted plasma core -->
				<ngt-mesh #core [select]="optBackIn()">
					<ngt-octahedron-geometry *args="[0.56, 0]" />
					<ngt-mesh-standard-material
						color="#e879f9"
						emissive="#a855f7"
						[emissiveIntensity]="1.4"
						[metalness]="0.25"
						[roughness]="0.2"
					/>
				</ngt-mesh>
			</ngt-group>
		</ngt-group>

		<ngtp-effect-composer>
			<ngtp-selective-bloom
				[lights]="[ambient, dir]"
				[options]="{ intensity: 3.2, luminanceThreshold: 0.1, luminanceSmoothing: 0.05 }"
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
	protected readonly ribAngles = Array.from({ length: 6 }, (_, i) => (i * Math.PI * 2) / 6);
	protected readonly fluxNodeAngles = Array.from({ length: 4 }, (_, i) => (i * Math.PI * 2) / 4);

	excludeSubtree = input(true);
	optBackIn = input(true);

	private topRingRef = viewChild.required<ElementRef<THREE.Group>>('topRing');
	private bottomRingRef = viewChild.required<ElementRef<THREE.Group>>('bottomRing');
	private coreRef = viewChild.required<ElementRef<THREE.Mesh>>('core');

	constructor() {
		extend(THREE);

		beforeRender(({ delta }) => {
			this.topRingRef().nativeElement.rotation.y += delta * 0.45;
			this.bottomRingRef().nativeElement.rotation.y -= delta * 0.45;
			this.coreRef().nativeElement.rotation.y += delta * 0.65;
			this.coreRef().nativeElement.rotation.x += delta * 0.4;
		});
	}
}

@Component({
	selector: 'app-selection-exclude-demo',
	template: `
		<ngt-canvas [camera]="{ position: [0, 0.65, 5.2], fov: 45 }">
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
