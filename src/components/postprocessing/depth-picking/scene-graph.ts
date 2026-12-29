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

		<!-- pickable colorful geometry at varied depths -->
		<ngt-group (click)="onPick($event)" (pointermove)="onPick($event)">
			<ngt-mesh #torusKnot [position]="[-2, 0.3, -1]">
				<ngt-torus-knot-geometry *args="[0.65, 0.2, 128, 32]" />
				<ngt-mesh-standard-material color="#f43f5e" [metalness]="0.25" [roughness]="0.35" />
			</ngt-mesh>

			<ngt-mesh #icosahedron [position]="[0, 0.25, 0.6]">
				<ngt-icosahedron-geometry *args="[0.75, 0]" />
				<ngt-mesh-standard-material color="#06b6d4" [metalness]="0.2" [roughness]="0.3" flatShading />
			</ngt-mesh>

			<ngt-mesh [position]="[2.1, 0.1, -0.8]" [rotation.y]="0.5">
				<ngt-box-geometry *args="[1.1, 1.1, 1.1]" />
				<ngt-mesh-standard-material color="#f59e0b" [metalness]="0.2" [roughness]="0.4" />
			</ngt-mesh>

			<ngt-mesh [position]="[-0.7, 1.05, -2.6]">
				<ngt-sphere-geometry *args="[0.6, 32, 32]" />
				<ngt-mesh-standard-material color="#8b5cf6" [metalness]="0.3" [roughness]="0.35" />
			</ngt-mesh>

			<ngt-mesh [rotation.x]="-Math.PI / 2" [position.y]="-1.1">
				<ngt-plane-geometry *args="[14, 14]" />
				<ngt-mesh-standard-material color="#1e293b" [metalness]="0.3" [roughness]="0.7" />
			</ngt-mesh>
		</ngt-group>

		<!-- 3d hit marker snapped to picked world position -->
		@if (hitPosition(); as pos) {
			<ngt-mesh [position]="pos">
				<ngt-sphere-geometry *args="[0.12, 24, 24]" />
				<ngt-mesh-basic-material color="#4ade80" [depthWrite]="false" />
			</ngt-mesh>
		}

		<ngtp-effect-composer>
			<ngtp-depth-picking />
		</ngtp-effect-composer>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtArgs, NgtpEffectComposer, NgtpDepthPicking],
})
export class SceneGraph {
	protected readonly Math = Math;

	picked = output<DepthPickInfo>();

	protected hitPosition = signal<[number, number, number] | null>(null);

	private store = injectStore();
	private destroyRef = inject(DestroyRef);
	private depthPickingRef = viewChild.required(NgtpDepthPicking);
	private torusKnotRef = viewChild.required<ElementRef<THREE.Mesh>>('torusKnot');
	private icosahedronRef = viewChild.required<ElementRef<THREE.Mesh>>('icosahedron');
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
			const torusKnot = this.torusKnotRef().nativeElement;
			const icosahedron = this.icosahedronRef().nativeElement;

			torusKnot.rotation.y += delta * 0.4;
			icosahedron.rotation.x += delta * 0.35;
			icosahedron.rotation.y += delta * 0.45;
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
			this.hitPosition.set(coords);
			this.picked.emit({ status: 'hit', depth, point: coords });
		} else {
			this.hitPosition.set(null);
			this.picked.emit({ status: 'miss', depth, point: null });
		}
	}
}
