import {
	ChangeDetectionStrategy,
	Component,
	computed,
	CUSTOM_ELEMENTS_SCHEMA,
	DestroyRef,
	ElementRef,
	inject,
	input,
	signal,
	viewChild,
} from '@angular/core';
import { beforeRender, extend, injectStore, NgtArgs, NgtParent } from 'angular-three';
import { NgtsOrbitControls } from 'angular-three-soba/controls';
import { TweakpaneCheckbox, TweakpaneList, TweakpanePane } from 'angular-three-tweakpane';
import { NgtCanvas, provideNgtRenderer } from 'angular-three/dom';
import * as THREE from 'three';

@Component({
	selector: 'app-parent-args-scene',
	template: `
		<ngt-color *args="['#0e1117']" attach="background" />

		<ngt-ambient-light [intensity]="Math.PI * 0.45" />
		<ngt-directional-light [position]="[3.5, 6.5, 4.5]" [intensity]="Math.PI * 0.9" />
		<ngt-point-light color="#22d3ee" [position]="[-2.4, 1.8, 1.6]" [intensity]="4" [distance]="7" />
		<ngt-point-light color="#f59e0b" [position]="[2.4, 1.8, 1.6]" [intensity]="4" [distance]="7" />

		<!-- Grounded studio console desk and twin turntables scaled responsively for narrow viewports -->
		<ngt-group [scale]="deckScale()">
			<ngt-mesh [position]="[0, -0.32, 0]">
				<ngt-box-geometry *args="[7.6, 0.24, 4.2]" />
				<ngt-mesh-standard-material color="#151b26" [metalness]="0.2" [roughness]="0.8" />
			</ngt-mesh>

			<!-- Left Turntable (Cyan) -->
			<ngt-group [position]="[-1.45, 0, 0]">
				<!-- Matte chassis -->
				<ngt-mesh [position]="[0, -0.09, 0]">
					<ngt-box-geometry *args="[2.4, 0.22, 2.2]" />
					<ngt-mesh-standard-material color="#1f2937" [metalness]="0.3" [roughness]="0.65" />
				</ngt-mesh>

				<!-- Cyan glowing front accent bar -->
				<ngt-mesh [position]="[0, -0.09, 1.11]">
					<ngt-box-geometry *args="[2.16, 0.045, 0.04]" />
					<ngt-mesh-standard-material color="#22d3ee" emissive="#22d3ee" [emissiveIntensity]="1.4" />
				</ngt-mesh>

				<!-- Rotating platter assembly -->
				<ngt-group #leftPlatter [position.y]="0.12">
					<!-- Sub-platter collar -->
					<ngt-mesh [position.y]="-0.07">
						<ngt-cylinder-geometry *args="[0.76, 0.82, 0.06, 36]" />
						<ngt-mesh-standard-material color="#334155" [metalness]="0.65" [roughness]="0.35" />
					</ngt-mesh>

					<!-- Brushed metallic platter disc -->
					<ngt-mesh>
						<ngt-cylinder-geometry *args="[0.98, 1.0, 0.09, 48]" />
						<ngt-mesh-standard-material color="#475569" [metalness]="0.75" [roughness]="0.28" />
					</ngt-mesh>

					<!-- Edge strobe ring -->
					<ngt-mesh [position.y]="0.015" [rotation.x]="Math.PI / 2">
						<ngt-torus-geometry *args="[0.985, 0.016, 12, 64]" />
						<ngt-mesh-standard-material
							color="#22d3ee"
							emissive="#0891b2"
							[emissiveIntensity]="0.55"
							[metalness]="0.5"
							[roughness]="0.3"
						/>
					</ngt-mesh>

					<!-- Platter rim strobe pip -->
					<ngt-mesh [position]="[0.95, 0.048, 0]">
						<ngt-box-geometry *args="[0.08, 0.012, 0.03]" />
						<ngt-mesh-basic-material color="#22d3ee" />
					</ngt-mesh>

					<!-- Center chrome spindle pin -->
					<ngt-mesh [position.y]="0.09">
						<ngt-cylinder-geometry *args="[0.028, 0.028, 0.18, 20]" />
						<ngt-mesh-standard-material color="#e2e8f0" [metalness]="0.92" [roughness]="0.12" />
					</ngt-mesh>
				</ngt-group>

				<!-- Stationary side tonearm assembly -->
				<ngt-group [position]="[1.0, 0.02, -0.82]">
					<ngt-mesh [position.y]="0.06">
						<ngt-cylinder-geometry *args="[0.13, 0.15, 0.12, 24]" />
						<ngt-mesh-standard-material color="#334155" [metalness]="0.7" [roughness]="0.3" />
					</ngt-mesh>
					<ngt-mesh [position.y]="0.15">
						<ngt-cylinder-geometry *args="[0.075, 0.075, 0.08, 20]" />
						<ngt-mesh-standard-material color="#94a3b8" [metalness]="0.85" [roughness]="0.2" />
					</ngt-mesh>
					<ngt-group [position.y]="0.16" [rotation.y]="-0.06">
						<ngt-mesh [position]="[0, 0, 0.62]" [rotation.x]="Math.PI / 2">
							<ngt-cylinder-geometry *args="[0.016, 0.016, 1.24, 14]" />
							<ngt-mesh-standard-material color="#cbd5e1" [metalness]="0.9" [roughness]="0.15" />
						</ngt-mesh>
						<ngt-mesh [position]="[0, -0.01, 1.28]">
							<ngt-box-geometry *args="[0.08, 0.045, 0.18]" />
							<ngt-mesh-standard-material color="#1e293b" [metalness]="0.4" [roughness]="0.45" />
						</ngt-mesh>
					</ngt-group>
				</ngt-group>
			</ngt-group>

			<!-- Right Turntable (Amber) -->
			<ngt-group [position]="[1.45, 0, 0]">
				<!-- Matte chassis -->
				<ngt-mesh [position]="[0, -0.09, 0]">
					<ngt-box-geometry *args="[2.4, 0.22, 2.2]" />
					<ngt-mesh-standard-material color="#1f2937" [metalness]="0.3" [roughness]="0.65" />
				</ngt-mesh>

				<!-- Amber glowing front accent bar -->
				<ngt-mesh [position]="[0, -0.09, 1.11]">
					<ngt-box-geometry *args="[2.16, 0.045, 0.04]" />
					<ngt-mesh-standard-material color="#f59e0b" emissive="#f59e0b" [emissiveIntensity]="1.4" />
				</ngt-mesh>

				<!-- Rotating platter assembly -->
				<ngt-group #rightPlatter [position.y]="0.12">
					<!-- Sub-platter collar -->
					<ngt-mesh [position.y]="-0.07">
						<ngt-cylinder-geometry *args="[0.76, 0.82, 0.06, 36]" />
						<ngt-mesh-standard-material color="#334155" [metalness]="0.65" [roughness]="0.35" />
					</ngt-mesh>

					<!-- Brushed metallic platter disc -->
					<ngt-mesh>
						<ngt-cylinder-geometry *args="[0.98, 1.0, 0.09, 48]" />
						<ngt-mesh-standard-material color="#475569" [metalness]="0.75" [roughness]="0.28" />
					</ngt-mesh>

					<!-- Edge strobe ring -->
					<ngt-mesh [position.y]="0.015" [rotation.x]="Math.PI / 2">
						<ngt-torus-geometry *args="[0.985, 0.016, 12, 64]" />
						<ngt-mesh-standard-material
							color="#f59e0b"
							emissive="#d97706"
							[emissiveIntensity]="0.55"
							[metalness]="0.5"
							[roughness]="0.3"
						/>
					</ngt-mesh>

					<!-- Platter rim strobe pip -->
					<ngt-mesh [position]="[0.95, 0.048, 0]">
						<ngt-box-geometry *args="[0.08, 0.012, 0.03]" />
						<ngt-mesh-basic-material color="#f59e0b" />
					</ngt-mesh>

					<!-- Center chrome spindle pin -->
					<ngt-mesh [position.y]="0.09">
						<ngt-cylinder-geometry *args="[0.028, 0.028, 0.18, 20]" />
						<ngt-mesh-standard-material color="#e2e8f0" [metalness]="0.92" [roughness]="0.12" />
					</ngt-mesh>
				</ngt-group>

				<!-- Stationary side tonearm assembly -->
				<ngt-group [position]="[1.0, 0.02, -0.82]">
					<ngt-mesh [position.y]="0.06">
						<ngt-cylinder-geometry *args="[0.13, 0.15, 0.12, 24]" />
						<ngt-mesh-standard-material color="#334155" [metalness]="0.7" [roughness]="0.3" />
					</ngt-mesh>
					<ngt-mesh [position.y]="0.15">
						<ngt-cylinder-geometry *args="[0.075, 0.075, 0.08, 20]" />
						<ngt-mesh-standard-material color="#94a3b8" [metalness]="0.85" [roughness]="0.2" />
					</ngt-mesh>
					<ngt-group [position.y]="0.16" [rotation.y]="-0.06">
						<ngt-mesh [position]="[0, 0, 0.62]" [rotation.x]="Math.PI / 2">
							<ngt-cylinder-geometry *args="[0.016, 0.016, 1.24, 14]" />
							<ngt-mesh-standard-material color="#cbd5e1" [metalness]="0.9" [roughness]="0.15" />
						</ngt-mesh>
						<ngt-mesh [position]="[0, -0.01, 1.28]">
							<ngt-box-geometry *args="[0.08, 0.045, 0.18]" />
							<ngt-mesh-standard-material color="#1e293b" [metalness]="0.4" [roughness]="0.45" />
						</ngt-mesh>
					</ngt-group>
				</ngt-group>
			</ngt-group>
		</ngt-group>

		<!-- Root-declared vinyl record reparented onto the active platter via *parent -->
		<ng-container *parent="activePlatter">
			@if (mounted()) {
				<ngt-mesh *args="[recordGeometry(), vinylMaterial]" [position.y]="0.07">
					<!-- Center record label disc -->
					<ngt-mesh [position.y]="0.025">
						<ngt-cylinder-geometry *args="[labelRadius(), labelRadius(), 0.012, 32]" />
						<ngt-mesh-standard-material [color]="labelColor()" [roughness]="0.45" />
					</ngt-mesh>

					<!-- High-contrast white strobe bar proving platter rotation inheritance -->
					<ngt-mesh [position]="[indexOffset(), 0.032, 0]">
						<ngt-box-geometry *args="[indexLength(), 0.008, 0.055]" />
						<ngt-mesh-basic-material color="#f8fafc" />
					</ngt-mesh>
				</ngt-mesh>
			}
		</ng-container>

		<ngts-orbit-controls
			[options]="{
				enableDamping: true,
				enablePan: false,
				minDistance: 3.2,
				maxDistance: 8,
				target: [0, -0.1, 0],
			}"
		/>
	`,
	imports: [NgtArgs, NgtParent, NgtsOrbitControls],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
class ParentArgsScene {
	protected readonly Math = Math;

	deck = input<'left' | 'right'>('left');
	recordSize = input<12 | 7>(12);
	mounted = input(true);

	private store = injectStore();
	private leftPlatter = viewChild<ElementRef<THREE.Group>>('leftPlatter');
	private rightPlatter = viewChild<ElementRef<THREE.Group>>('rightPlatter');

	protected deckScale = computed(() => Math.min(1, (this.store.viewport().width * 0.92) / 5.4));
	protected activePlatter = computed(() => (this.deck() === 'left' ? this.leftPlatter() : this.rightPlatter()));

	private readonly record12Geometry = new THREE.CylinderGeometry(0.92, 0.92, 0.04, 48);
	private readonly record7Geometry = new THREE.CylinderGeometry(0.58, 0.58, 0.04, 48);
	protected readonly vinylMaterial = new THREE.MeshStandardMaterial({
		color: '#111827',
		metalness: 0.35,
		roughness: 0.25,
	});

	protected recordGeometry = computed(() =>
		this.recordSize() === 12 ? this.record12Geometry : this.record7Geometry,
	);
	protected labelRadius = computed(() => (this.recordSize() === 12 ? 0.34 : 0.24));
	protected labelColor = computed(() => (this.recordSize() === 12 ? '#ec4899' : '#38bdf8'));
	protected indexOffset = computed(() => (this.recordSize() === 12 ? 0.58 : 0.36));
	protected indexLength = computed(() => (this.recordSize() === 12 ? 0.42 : 0.24));

	constructor() {
		extend(THREE);

		inject(DestroyRef).onDestroy(() => {
			this.record12Geometry.dispose();
			this.record7Geometry.dispose();
			this.vinylMaterial.dispose();
		});

		beforeRender(({ delta }) => {
			const left = this.leftPlatter()?.nativeElement;
			if (left) left.rotation.y += delta * 1.15;

			const right = this.rightPlatter()?.nativeElement;
			if (right) right.rotation.y -= delta * 1.85;
		});
	}
}

@Component({
	selector: 'app-parent-args-demo',
	template: `
		<ngt-canvas [camera]="{ position: [0, 3.0, 4.7], fov: 40 }">
			<app-parent-args-scene *canvasContent [deck]="deck()" [recordSize]="recordSize()" [mounted]="mounted()" />
		</ngt-canvas>

		<tweakpane-pane title="*parent + *args + @if" [container]="host">
			<tweakpane-list [(value)]="deck" label="deck (*parent)" [options]="deckOptions" />
			<tweakpane-list [(value)]="recordSize" label="record (*args)" [options]="recordSizeOptions" />
			<tweakpane-checkbox [(value)]="mounted" label="mounted (@if)" />
		</tweakpane-pane>
	`,
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'parent-args-demo relative block h-full' },
	imports: [NgtCanvas, ParentArgsScene, TweakpanePane, TweakpaneList, TweakpaneCheckbox],
})
export default class ParentArgsDemo {
	static clientProviders = [provideNgtRenderer()];

	protected host = inject(ElementRef);
	protected deck = signal<'left' | 'right'>('left');
	protected recordSize = signal<12 | 7>(12);
	protected mounted = signal(true);

	protected readonly deckOptions: Record<string, 'left' | 'right'> = {
		'Left Deck (Cyan)': 'left',
		'Right Deck (Amber)': 'right',
	};
	protected readonly recordSizeOptions: Record<string, 12 | 7> = {
		'12" LP': 12,
		'7" Single': 7,
	};
}
