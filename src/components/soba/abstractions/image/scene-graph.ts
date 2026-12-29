import { DOCUMENT } from '@angular/common';
import {
	ChangeDetectionStrategy,
	Component,
	computed,
	CUSTOM_ELEMENTS_SCHEMA,
	DestroyRef,
	inject,
	input,
} from '@angular/core';
import { NgtsImage } from 'angular-three-soba/abstractions';
import * as THREE from 'three';

function createPosterTexture(document: Document): THREE.CanvasTexture {
	const canvas = document.createElement('canvas');
	canvas.width = 512;
	canvas.height = 256;

	const ctx = canvas.getContext('2d');
	if (ctx) {
		// vibrant diagonal gradient background
		const bg = ctx.createLinearGradient(0, 0, 512, 256);
		bg.addColorStop(0, '#0f172a');
		bg.addColorStop(0.45, '#1d4ed8');
		bg.addColorStop(1, '#db2777');
		ctx.fillStyle = bg;
		ctx.fillRect(0, 0, 512, 256);

		// bold geometric diagonal stripes
		ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
		for (let i = -256; i < 640; i += 48) {
			ctx.beginPath();
			ctx.moveTo(i, 0);
			ctx.lineTo(i + 22, 0);
			ctx.lineTo(i - 106, 256);
			ctx.lineTo(i - 128, 256);
			ctx.closePath();
			ctx.fill();
		}

		// glowing sunset disc
		const sun = ctx.createLinearGradient(256, 36, 256, 200);
		sun.addColorStop(0, '#fde047');
		sun.addColorStop(0.55, '#fb923c');
		sun.addColorStop(1, '#f43f5e');
		ctx.fillStyle = sun;
		ctx.beginPath();
		ctx.arc(256, 128, 82, 0, Math.PI * 2);
		ctx.fill();

		// crisp framing circles and horizon bars
		ctx.strokeStyle = '#38bdf8';
		ctx.lineWidth = 6;
		ctx.beginPath();
		ctx.arc(256, 128, 100, 0, Math.PI * 2);
		ctx.stroke();

		ctx.fillStyle = '#0f172a';
		for (let y = 148; y < 216; y += 14) {
			ctx.fillRect(150, y, 212, 4);
		}

		// accent corner triangles
		ctx.fillStyle = '#34d399';
		ctx.beginPath();
		ctx.moveTo(28, 28);
		ctx.lineTo(96, 28);
		ctx.lineTo(28, 96);
		ctx.closePath();
		ctx.fill();

		ctx.fillStyle = '#a78bfa';
		ctx.beginPath();
		ctx.moveTo(484, 228);
		ctx.lineTo(416, 228);
		ctx.lineTo(484, 160);
		ctx.closePath();
		ctx.fill();
	}

	const texture = new THREE.CanvasTexture(canvas);
	texture.colorSpace = THREE.SRGBColorSpace;
	texture.needsUpdate = true;
	return texture;
}

@Component({
	selector: 'app-scene-graph',
	template: `
		<ngts-image [texture]="texture" [options]="imageOptions()" />
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtsImage],
})
export class SceneGraph {
	zoom = input(1);
	radius = input(0.18);
	grayscale = input(0);
	opacity = input(1);
	scale = input<[number, number]>([3.2, 2]);

	protected texture: THREE.CanvasTexture;

	protected imageOptions = computed(() => ({
		position: [0, 0, 0] as [number, number, number],
		scale: this.scale(),
		zoom: this.zoom(),
		radius: this.radius(),
		grayscale: this.grayscale(),
		opacity: this.opacity(),
		side: THREE.DoubleSide,
	}));

	constructor() {
		const document = inject(DOCUMENT);
		this.texture = createPosterTexture(document);

		inject(DestroyRef).onDestroy(() => {
			this.texture.dispose();
		});
	}
}
