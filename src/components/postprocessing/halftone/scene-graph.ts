import {
	booleanAttribute,
	ChangeDetectionStrategy,
	Component,
	computed,
	CUSTOM_ELEMENTS_SCHEMA,
	ElementRef,
	input,
	viewChild,
} from '@angular/core';
import { beforeRender, NgtArgs } from 'angular-three';
import {
	HalftoneShape,
	NgtpEffectComposer,
	NgtpHalftone,
	type NgtpHalftoneOptions,
} from 'angular-three-postprocessing';
import * as THREE from 'three';

@Component({
	selector: 'app-scene-graph',
	template: `
		<!-- contrasting 2-point studio lighting separates smooth shade ramps into halftone channels -->
		<ngt-directional-light [intensity]="2.6" [position]="[4, 5, 4]" color="#fff7ed" />
		<ngt-point-light [intensity]="2" [position]="[-4, 2.5, 2.5]" color="#38bdf8" [decay]="0" />

		<!-- studio backdrop floor and stepped circular pedestal -->
		<ngt-mesh [rotation.x]="-Math.PI / 2" [position.y]="-1.35">
			<ngt-plane-geometry *args="[18, 18]" />
			<ngt-mesh-standard-material color="#312e81" [metalness]="0.2" [roughness]="0.65" />
		</ngt-mesh>
		<ngt-group [position]="[-0.85, -1.35, 0]">
			<ngt-mesh [position.y]="0.11">
				<ngt-cylinder-geometry *args="[1.4, 1.55, 0.22, 48]" />
				<ngt-mesh-standard-material color="#4338ca" [metalness]="0.2" [roughness]="0.45" />
			</ngt-mesh>
			<ngt-mesh [position.y]="0.31">
				<ngt-cylinder-geometry *args="[1.08, 1.2, 0.18, 48]" />
				<ngt-mesh-standard-material color="#6366f1" [metalness]="0.2" [roughness]="0.4" />
			</ngt-mesh>
		</ngt-group>

		<!-- stylized retro rocket tilted on pedestal, spinning around its local y axis -->
		<ngt-group [position]="[-0.85, 0.2, 0]" [rotation.z]="-0.18">
			<ngt-group #rocket>
				<!-- rounded nose cone and tip -->
				<ngt-mesh [position.y]="0.94">
					<ngt-cone-geometry *args="[0.35, 0.68, 32]" />
					<ngt-mesh-standard-material color="#f43f5e" [metalness]="0.15" [roughness]="0.3" />
				</ngt-mesh>
				<ngt-mesh [position.y]="1.26">
					<ngt-sphere-geometry *args="[0.06, 16, 16]" />
					<ngt-mesh-standard-material color="#fef3c7" [metalness]="0.1" [roughness]="0.35" />
				</ngt-mesh>

				<!-- coral-red main fuselage and cream center band -->
				<ngt-mesh [position.y]="-0.08">
					<ngt-cylinder-geometry *args="[0.35, 0.44, 1.36, 32]" />
					<ngt-mesh-standard-material color="#f43f5e" [metalness]="0.15" [roughness]="0.3" />
				</ngt-mesh>
				<ngt-mesh [position.y]="-0.02">
					<ngt-cylinder-geometry *args="[0.44, 0.44, 0.28, 32]" />
					<ngt-mesh-standard-material color="#fef3c7" [metalness]="0.1" [roughness]="0.35" />
				</ngt-mesh>

				<!-- recessed cyan porthole rim and glass -->
				<ngt-mesh [position]="[0, -0.02, 0.45]">
					<ngt-torus-geometry *args="[0.16, 0.045, 16, 32]" />
					<ngt-mesh-standard-material color="#38bdf8" [metalness]="0.25" [roughness]="0.25" />
				</ngt-mesh>
				<ngt-mesh [position]="[0, -0.02, 0.43]" [rotation.x]="Math.PI / 2">
					<ngt-cylinder-geometry *args="[0.13, 0.13, 0.04, 24]" />
					<ngt-mesh-standard-material color="#0c4a6e" [metalness]="0.35" [roughness]="0.2" />
				</ngt-mesh>

				<!-- 3 angled tail fins -->
				@for (angle of finAngles; track angle) {
					<ngt-group [rotation.y]="angle">
						<ngt-mesh [position]="[0.45, -0.56, 0]" [rotation.z]="-0.32">
							<ngt-box-geometry *args="[0.32, 0.6, 0.07]" />
							<ngt-mesh-standard-material color="#fb923c" [metalness]="0.15" [roughness]="0.35" />
						</ngt-mesh>
					</ngt-group>
				}

				<!-- warm amber thruster bell -->
				<ngt-mesh [position.y]="-0.9">
					<ngt-cylinder-geometry *args="[0.2, 0.34, 0.3, 24]" />
					<ngt-mesh-standard-material
						color="#f59e0b"
						emissive="#f59e0b"
						[emissiveIntensity]="0.35"
						[metalness]="0.3"
						[roughness]="0.3"
					/>
				</ngt-mesh>
			</ngt-group>
		</ngt-group>

		<!-- ringed planet in upper-right midground -->
		<ngt-group #planet [position]="[1.75, 0.75, -0.7]">
			<ngt-mesh>
				<ngt-sphere-geometry *args="[0.68, 36, 36]" />
				<ngt-mesh-standard-material color="#facc15" [metalness]="0.1" [roughness]="0.3" />
			</ngt-mesh>
			<ngt-mesh [rotation]="[Math.PI / 2 + 0.42, 0, -0.32]" [scale]="[1, 1, 0.32]">
				<ngt-torus-geometry *args="[1.12, 0.085, 20, 64]" />
				<ngt-mesh-standard-material color="#22d3ee" [metalness]="0.2" [roughness]="0.25" />
			</ngt-mesh>
		</ngt-group>

		<ngtp-effect-composer>
			<ngtp-halftone [options]="halftoneOptions()" />
		</ngtp-effect-composer>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtArgs, NgtpEffectComposer, NgtpHalftone],
})
export class SceneGraph {
	protected readonly Math = Math;
	protected readonly finAngles = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3];

	shape = input(HalftoneShape.Dot);
	radius = input(4);
	scatter = input(0);
	greyscale = input(false, { transform: booleanAttribute });

	protected halftoneOptions = computed<NgtpHalftoneOptions>(() => ({
		shape: this.shape(),
		radius: this.radius(),
		scatter: this.scatter(),
		greyscale: this.greyscale(),
	}));

	private rocketRef = viewChild.required<ElementRef<THREE.Group>>('rocket');
	private planetRef = viewChild.required<ElementRef<THREE.Group>>('planet');

	constructor() {
		beforeRender(({ delta }) => {
			this.rocketRef().nativeElement.rotation.y += delta * 0.55;
			this.planetRef().nativeElement.rotation.y += delta * 0.35;
		});
	}
}
