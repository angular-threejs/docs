import {
	ChangeDetectionStrategy,
	Component,
	CUSTOM_ELEMENTS_SCHEMA,
	DestroyRef,
	ElementRef,
	inject,
	signal,
	viewChild,
	viewChildren,
} from '@angular/core';
import { beforeRender, extend, NgtArgs, type NgtThreeEvent } from 'angular-three';
import { NgtsFisheye } from 'angular-three-soba/cameras';
import * as THREE from 'three';
import { BoxGeometry, GridHelper, Mesh, MeshStandardMaterial, TorusGeometry } from 'three';

interface GalleryCube {
	id: number;
	color: string;
	position: [number, number, number];
	phase: number;
}

const CUBE_COLORS = ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#6a4c93', '#ff924c'];

const GALLERY_CUBES: GalleryCube[] = CUBE_COLORS.map((color, index) => {
	const angle = (index / CUBE_COLORS.length) * Math.PI * 2;
	const radius = 3.1;
	return {
		id: index,
		color,
		position: [Math.cos(angle) * radius, 0.35, Math.sin(angle) * radius],
		phase: angle,
	};
});

@Component({
	selector: 'app-scene-graph',
	template: `
		<ngts-fisheye [options]="{ zoom: 0, resolution: 512, segments: 64 }">
			<ngt-mesh #torus [position.y]="0.35">
				<ngt-torus-geometry *args="[1.05, 0.32, 24, 64]" />
				<ngt-mesh-standard-material
					color="#e2e8f0"
					emissive="#38bdf8"
					[emissiveIntensity]="0.25"
					[roughness]="0.25"
					[metalness]="0.65"
				/>
			</ngt-mesh>

			@for (cube of cubes; track cube.id) {
				<ngt-mesh
					#cubeMesh
					[position]="cube.position"
					[scale]="hoveredId() === cube.id ? 1.3 : 1"
					(pointerover)="onCubeOver($event, cube.id)"
					(pointerout)="onCubeOut($event, cube.id)"
				>
					<ngt-box-geometry *args="[0.9, 0.9, 0.9]" />
					<ngt-mesh-standard-material
						[color]="cube.color"
						[emissive]="cube.color"
						[emissiveIntensity]="hoveredId() === cube.id ? 0.75 : 0.1"
						[roughness]="0.3"
						[metalness]="0.2"
					/>
				</ngt-mesh>
			}

			<ngt-grid-helper *args="[14, 14, '#475569', '#1e293b']" [position.y]="-1.6" />
		</ngts-fisheye>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtArgs, NgtsFisheye],
})
export class SceneGraph {
	protected readonly cubes = GALLERY_CUBES;
	protected hoveredId = signal<number | null>(null);

	private torusRef = viewChild<ElementRef<THREE.Mesh>>('torus');
	private cubeRefs = viewChildren<ElementRef<THREE.Mesh>>('cubeMesh');

	constructor() {
		extend({ BoxGeometry, GridHelper, Mesh, MeshStandardMaterial, TorusGeometry });

		inject(DestroyRef).onDestroy(() => {
			if (typeof document !== 'undefined') {
				document.body.style.cursor = 'auto';
			}
		});

		beforeRender(({ clock, delta }) => {
			const torus = this.torusRef()?.nativeElement;
			if (torus) {
				torus.rotation.x += delta * 0.5;
				torus.rotation.y += delta * 0.7;
			}

			const t = clock.elapsedTime;
			const meshes = this.cubeRefs();
			for (let i = 0; i < meshes.length; i++) {
				const mesh = meshes[i].nativeElement;
				const cube = GALLERY_CUBES[i];
				if (!mesh || !cube) continue;
				mesh.position.y = 0.35 + Math.sin(t * 1.8 + cube.phase) * 0.35;
				mesh.rotation.x += delta * 0.4;
				mesh.rotation.y += delta * 0.6;
			}
		});
	}

	protected onCubeOver(event: NgtThreeEvent<PointerEvent>, id: number) {
		event.stopPropagation();
		this.hoveredId.set(id);
		if (typeof document !== 'undefined') {
			document.body.style.cursor = 'pointer';
		}
	}

	protected onCubeOut(event: NgtThreeEvent<PointerEvent>, id: number) {
		event.stopPropagation();
		if (this.hoveredId() === id) {
			this.hoveredId.set(null);
		}
		if (typeof document !== 'undefined') {
			document.body.style.cursor = 'auto';
		}
	}
}
