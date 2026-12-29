import {
	ChangeDetectionStrategy,
	Component,
	CUSTOM_ELEMENTS_SCHEMA,
	ElementRef,
	input,
	viewChild,
} from '@angular/core';
import { beforeRender, NgtArgs } from 'angular-three';
import { NgtsPresentationControls } from 'angular-three-soba/controls';
import * as THREE from 'three';

@Component({
	selector: 'app-scene-graph',
	template: `
		<ngts-presentation-controls
			[options]="{
				position: [0, 0.15, 0],
				global: global(),
				snap: snap(),
				damping: damping(),
				speed: speed(),
				zoom: 1.06,
				rotation: [0.15, -0.35, 0],
				polar: [-Math.PI / 3, Math.PI / 3],
				azimuth: [-Math.PI / 2, Math.PI / 2],
			}"
		>
			<!-- layered product showcase totem -->
			<ngt-group>
				<ngt-mesh>
					<ngt-box-geometry *args="[2.2, 1.4, 0.22]" />
					<ngt-mesh-standard-material color="#1e293b" [metalness]="0.5" [roughness]="0.3" />
				</ngt-mesh>

				<ngt-mesh [position.z]="0.16">
					<ngt-box-geometry *args="[1.85, 1.05, 0.08]" />
					<ngt-mesh-standard-material color="#38bdf8" [metalness]="0.3" [roughness]="0.25" />
				</ngt-mesh>

				<ngt-mesh #gem [position.z]="0.55">
					<ngt-octahedron-geometry *args="[0.42, 0]" />
					<ngt-mesh-standard-material color="#f97316" [metalness]="0.4" [roughness]="0.2" />
				</ngt-mesh>

				<ngt-mesh [position.y]="-0.9">
					<ngt-cylinder-geometry *args="[0.6, 0.85, 0.28, 32]" />
					<ngt-mesh-standard-material color="#334155" [metalness]="0.6" [roughness]="0.35" />
				</ngt-mesh>
			</ngt-group>
		</ngts-presentation-controls>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtArgs, NgtsPresentationControls],
})
export class SceneGraph {
	protected readonly Math = Math;

	snap = input(true);
	damping = input(0.25);
	speed = input(1.5);
	global = input(false);

	private gemRef = viewChild<ElementRef<THREE.Mesh>>('gem');

	constructor() {
		beforeRender(({ delta }) => {
			const gem = this.gemRef()?.nativeElement;
			if (gem) {
				gem.rotation.y += delta * 0.9;
				gem.rotation.x += delta * 0.4;
			}
		});
	}
}
