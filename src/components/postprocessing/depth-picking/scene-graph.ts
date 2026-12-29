import {
	ChangeDetectionStrategy,
	Component,
	CUSTOM_ELEMENTS_SCHEMA,
	DestroyRef,
	ElementRef,
	inject,
	output,
	signal,
	viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { beforeRender, injectStore, NgtArgs, type NgtThreeEvent } from 'angular-three';
import { NgtpDepthPicking, NgtpEffectComposer } from 'angular-three-postprocessing';
import * as THREE from 'three';

export interface DepthPickInfo {
	status: 'idle' | 'hit' | 'miss';
	depth: number | null;
	point: [number, number, number] | null;
}

@Component({
	selector: 'app-scene-graph',
	template: `
		<ngt-directional-light [intensity]="1.8" [position]="[4, 6, 4]" />

		<!-- staggered rangefinder course spanning clearly separated z depths (open sky above y > 1.4) -->
		<ngt-group (click)="onPick($event)" (pointermove)="onPick($event)">
			<!-- dark slate rangefinder deck floor and low stepped range lane markers -->
			<ngt-mesh [rotation.x]="-Math.PI / 2" [position.y]="-1.1">
				<ngt-plane-geometry *args="[16, 16]" />
				<ngt-mesh-standard-material color="#1e293b" [metalness]="0.3" [roughness]="0.7" />
			</ngt-mesh>
			@for (laneZ of rangeLanes; track laneZ) {
				<ngt-mesh [position]="[0, -1.08, laneZ]">
					<ngt-box-geometry *args="[6, 0.04, 0.14]" />
					<ngt-mesh-standard-material color="#334155" [metalness]="0.4" [roughness]="0.55" />
				</ngt-mesh>
			}

			<!-- foreground parapet wall (z = 1.1) -->
			<ngt-group [position]="[-1.7, -1.1, 1.1]" [rotation.y]="0.24">
				<ngt-mesh [position.y]="0.52">
					<ngt-box-geometry *args="[1.6, 1.04, 0.56]" />
					<ngt-mesh-standard-material color="#f43f5e" [metalness]="0.2" [roughness]="0.4" />
				</ngt-mesh>
				<ngt-mesh [position.y]="1.1">
					<ngt-box-geometry *args="[1.74, 0.14, 0.68]" />
					<ngt-mesh-standard-material color="#fb7185" [metalness]="0.25" [roughness]="0.35" />
				</ngt-mesh>
			</ngt-group>

			<!-- midground arched bridge gate (z = -0.6) framing the background tower -->
			<ngt-group [position]="[0.1, -1.1, -0.6]">
				@for (side of pierSides; track side) {
					<ngt-mesh [position]="[side * 1.58, 0.82, 0]">
						<ngt-box-geometry *args="[0.42, 1.64, 0.56]" />
						<ngt-mesh-standard-material color="#0284c7" [metalness]="0.25" [roughness]="0.4" />
					</ngt-mesh>
				}
				<ngt-mesh [position.y]="1.78">
					<ngt-box-geometry *args="[3.7, 0.28, 0.64]" />
					<ngt-mesh-standard-material color="#38bdf8" [metalness]="0.2" [roughness]="0.35" />
				</ngt-mesh>
				<ngt-mesh [position.y]="1.05" [scale]="[1.38, 0.58, 1]">
					<ngt-torus-geometry *args="[1, 0.1, 14, 32, Math.PI]" />
					<ngt-mesh-standard-material color="#38bdf8" [metalness]="0.2" [roughness]="0.35" />
				</ngt-mesh>
			</ngt-group>

			<!-- background signal tower (z = -2.8) with rotating radar dish -->
			<ngt-group [position]="[1.75, -1.1, -2.8]">
				<ngt-mesh [position.y]="0.28">
					<ngt-box-geometry *args="[1.15, 0.56, 1.15]" />
					<ngt-mesh-standard-material color="#7e22ce" [metalness]="0.25" [roughness]="0.4" />
				</ngt-mesh>
				<ngt-mesh [position.y]="1.26">
					<ngt-cylinder-geometry *args="[0.26, 0.48, 1.4, 6]" />
					<ngt-mesh-standard-material color="#a855f7" [metalness]="0.25" [roughness]="0.35" />
				</ngt-mesh>
				<ngt-group #radarDish [position.y]="2.08">
					<ngt-mesh [position]="[0, 0.04, 0.06]" [rotation.x]="Math.PI / 2.4">
						<ngt-cylinder-geometry *args="[0.38, 0.12, 0.16, 20]" />
						<ngt-mesh-standard-material color="#c084fc" [metalness]="0.3" [roughness]="0.25" />
					</ngt-mesh>
				</ngt-group>
			</ngt-group>
		</ngt-group>

		<!-- 3d laser reticle outside pickable group with depthWrite disabled so depth picking never self-picks -->
		@if (hitPoint(); as pos) {
			<ngt-group [position]="pos">
				<ngt-mesh [rotation.x]="-Math.PI / 2">
					<ngt-torus-geometry *args="[0.24, 0.02, 12, 36]" />
					<ngt-mesh-basic-material color="#22c55e" [depthWrite]="false" />
				</ngt-mesh>
				<ngt-mesh [position.y]="0.24">
					<ngt-cylinder-geometry *args="[0.012, 0.012, 0.48, 12]" />
					<ngt-mesh-basic-material color="#4ade80" [depthWrite]="false" />
				</ngt-mesh>
				<ngt-mesh>
					<ngt-sphere-geometry *args="[0.065, 20, 20]" />
					<ngt-mesh-basic-material color="#22c55e" [depthWrite]="false" />
				</ngt-mesh>
			</ngt-group>
		}

		<ngtp-effect-composer>
			<ngtp-depth-picking #depthPicking />
		</ngtp-effect-composer>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtArgs, NgtpEffectComposer, NgtpDepthPicking],
})
export class SceneGraph {
	protected readonly Math = Math;
	protected readonly pierSides = [-1, 1];
	protected readonly rangeLanes = [1.1, -0.6, -2.8];

	picked = output<DepthPickInfo>();

	protected hitPoint = signal<[number, number, number] | null>(null);

	private store = injectStore();
	private destroyRef = inject(DestroyRef);
	private depthPickingRef = viewChild.required(NgtpDepthPicking);
	private radarDishRef = viewChild.required<ElementRef<THREE.Group>>('radarDish');
	private pickVersion = 0;

	constructor() {
		this.destroyRef.onDestroy(() => {
			this.pickVersion++;
		});

		// pick background clicks to demonstrate far-plane misses
		this.store.snapshot.pointerMissed$.pipe(takeUntilDestroyed()).subscribe(() => {
			const { x, y } = this.store.snapshot.pointer;
			void this.pickAt(x, y);
		});

		beforeRender(({ delta }) => {
			this.radarDishRef().nativeElement.rotation.y += delta * 0.9;
		});
	}

	protected onPick(event: NgtThreeEvent<MouseEvent | PointerEvent>) {
		event.stopPropagation();
		void this.pickAt(event.pointer.x, event.pointer.y);
	}

	private async pickAt(ndcX: number, ndcY: number) {
		const version = ++this.pickVersion;
		const depthPicking = this.depthPickingRef();

		// identical ndc coordinates in the same frame coalesce into one gpu readback
		const [point, depth] = await Promise.all([
			depthPicking.pickWorldPosition(ndcX, ndcY),
			depthPicking.readDepth([ndcX, ndcY]),
		]);

		if (version !== this.pickVersion || this.destroyRef.destroyed) return;

		if (point) {
			const coords: [number, number, number] = [point.x, point.y, point.z];
			this.hitPoint.set(coords);
			this.picked.emit({ status: 'hit', depth, point: coords });
		} else {
			this.hitPoint.set(null);
			this.picked.emit({ status: 'miss', depth, point: null });
		}
	}
}
