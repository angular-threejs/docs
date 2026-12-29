import {
	ChangeDetectionStrategy,
	Component,
	computed,
	CUSTOM_ELEMENTS_SCHEMA,
	ElementRef,
	signal,
	viewChild,
} from '@angular/core';
import { beforeRender, injectStore, NgtArgs } from 'angular-three';
import { NgtsOrthographicCamera } from 'angular-three-soba/cameras';
import { cursor } from 'angular-three-soba/misc';
import { NgtsHUD } from 'angular-three-soba/staging';
import * as THREE from 'three';

@Component({
	selector: 'app-scene-graph',
	template: `
		<!-- main scene content -->
		<ngt-mesh #knot [position.y]="1">
			<ngt-torus-knot-geometry *args="[0.9, 0.28, 128, 24]" />
			<ngt-mesh-standard-material color="#58a6ff" [metalness]="0.4" [roughness]="0.25" />
		</ngt-mesh>

		<!-- hud overlay rendered in a dedicated virtual scene -->
		<ngts-hud [renderPriority]="1">
			<ng-template hudContent>
				<ngts-orthographic-camera [options]="{ makeDefault: true, position: [0, 0, 100] }" />
				<ngt-ambient-light [intensity]="Math.PI / 2" />
				<ngt-point-light [position]="[100, 100, 100]" [intensity]="Math.PI" [decay]="0" />

				<ngt-group #hudWidget [position]="cornerPosition()">
					<ngt-mesh (pointerover)="hudHovered.set(true)" (pointerout)="hudHovered.set(false)">
						<ngt-box-geometry *args="[48, 48, 48]" />
						<ngt-mesh-standard-material [color]="hudHovered() ? '#f78166' : '#7ee787'" [roughness]="0.35" />
					</ngt-mesh>
					<ngt-mesh>
						<ngt-box-geometry *args="[60, 60, 60]" />
						<ngt-mesh-basic-material wireframe transparent [opacity]="0.3" color="#e6edf3" />
					</ngt-mesh>
				</ngt-group>
			</ng-template>
		</ngts-hud>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtArgs, NgtsHUD, NgtsOrthographicCamera],
})
export class SceneGraph {
	protected readonly Math = Math;

	private store = injectStore();
	private knotRef = viewChild<ElementRef<THREE.Mesh>>('knot');
	private hudWidgetRef = viewChild<ElementRef<THREE.Group>>('hudWidget');

	protected hudHovered = signal(false);
	protected cornerPosition = computed<[number, number, number]>(() => [
		this.store.size.width() / 2 - 64,
		this.store.size.height() / 2 - 64,
		0,
	]);

	private matrix = new THREE.Matrix4();

	constructor() {
		cursor(this.hudHovered);

		beforeRender(({ camera, delta }) => {
			const knot = this.knotRef()?.nativeElement;
			if (knot) {
				knot.rotation.x += delta * 0.25;
				knot.rotation.y += delta * 0.4;
			}

			// mirror main camera orientation on the corner cube widget
			const hudWidget = this.hudWidgetRef()?.nativeElement;
			if (hudWidget) {
				this.matrix.copy(camera.matrix).invert();
				hudWidget.quaternion.setFromRotationMatrix(this.matrix);
			}
		});
	}
}
