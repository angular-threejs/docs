import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, viewChild } from '@angular/core';
import { beforeRender, extend, NgtArgs } from 'angular-three';
import {
	shaderMaterial,
	type NgtsShaderMaterialElement,
	type NgtsShaderMaterialInstance,
} from 'angular-three-soba/shaders';
import * as THREE from 'three';
import { DoubleSide, Mesh, PlaneGeometry } from 'three';

const AuroraWaveMaterial = shaderMaterial(
	{
		uTime: 0,
		uColorStart: new THREE.Color('#38bdf8'),
		uColorMid: new THREE.Color('#818cf8'),
		uColorEnd: new THREE.Color('#f472b6'),
	},
	/* glsl */ `
		uniform float uTime;
		varying vec2 vUv;
		varying float vElevation;

		void main() {
			vUv = uv;
			vec3 pos = position;
			float waveA = sin(pos.x * 2.2 + uTime * 1.6) * 0.18;
			float waveB = cos(pos.y * 2.8 - uTime * 1.2) * 0.14;
			pos.z += waveA + waveB;
			vElevation = waveA + waveB;
			gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
		}
	`,
	/* glsl */ `
		uniform float uTime;
		uniform vec3 uColorStart;
		uniform vec3 uColorMid;
		uniform vec3 uColorEnd;
		varying vec2 vUv;
		varying float vElevation;

		void main() {
			float bands = 0.5 + 0.5 * sin(vUv.x * 5.0 + vUv.y * 3.0 + uTime * 0.9);
			vec3 color = mix(uColorStart, uColorMid, smoothstep(0.0, 0.55, bands));
			color = mix(color, uColorEnd, smoothstep(0.45, 1.0, bands));
			color += vElevation * 0.35;
			gl_FragColor = vec4(color, 1.0);
		}
	`,
);

extend({ AuroraWaveMaterial, Mesh, PlaneGeometry });

declare global {
	interface HTMLElementTagNameMap {
		'ngt-aurora-wave-material': NgtsShaderMaterialElement<typeof AuroraWaveMaterial>;
	}
}

type AuroraWaveMaterialInstance = NgtsShaderMaterialInstance<{
	uTime: number;
	uColorStart: THREE.Color;
	uColorMid: THREE.Color;
	uColorEnd: THREE.Color;
}>;

@Component({
	selector: 'app-scene-graph',
	template: `
		<ngt-mesh [rotation.x]="-0.25">
			<ngt-plane-geometry *args="[3.2, 2.2, 48, 48]" />
			<ngt-aurora-wave-material #material [side]="DoubleSide" />
		</ngt-mesh>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtArgs],
})
export class SceneGraph {
	protected readonly DoubleSide = DoubleSide;

	private materialRef = viewChild<ElementRef<AuroraWaveMaterialInstance>>('material');

	constructor() {
		beforeRender(({ clock }) => {
			const material = this.materialRef()?.nativeElement;
			if (material) {
				material.uTime = clock.elapsedTime;
			}
		});
	}
}
