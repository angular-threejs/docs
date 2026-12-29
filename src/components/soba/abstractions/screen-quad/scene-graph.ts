import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, viewChild } from '@angular/core';
import { beforeRender, extend, NgtArgs } from 'angular-three';
import { NgtsScreenQuad } from 'angular-three-soba/abstractions';
import * as THREE from 'three';
import { IcosahedronGeometry, Mesh, MeshStandardMaterial, ShaderMaterial } from 'three';

const VERTEX_SHADER = /* glsl */ `
	varying vec2 vUv;

	void main() {
		vUv = uv;
		gl_Position = vec4(position.xy, 0.0, 1.0);
	}
`;

const FRAGMENT_SHADER = /* glsl */ `
	uniform float uTime;
	varying vec2 vUv;

	void main() {
		vec2 p = vUv * 2.0 - 1.0;
		float waveA = sin(p.x * 3.0 + uTime * 0.9) * cos(p.y * 2.4 - uTime * 0.7);
		float waveB = sin(length(p) * 5.0 - uTime * 1.4);
		float blend = clamp(0.5 + 0.35 * waveA + 0.25 * waveB, 0.0, 1.0);

		vec3 deep = vec3(0.05, 0.09, 0.18);
		vec3 cyan = vec3(0.14, 0.58, 0.85);
		vec3 magenta = vec3(0.76, 0.22, 0.62);

		vec3 color = mix(deep, cyan, smoothstep(0.15, 0.65, blend));
		color = mix(color, magenta, smoothstep(0.55, 0.98, blend));
		gl_FragColor = vec4(color, 1.0);
	}
`;

@Component({
	selector: 'app-scene-graph',
	template: `
		<!-- fullscreen clip-space animated shader quad rendered behind 3D objects -->
		<ngts-screen-quad [options]="{ renderOrder: -1 }">
			<ngt-shader-material
				#shader
				[vertexShader]="vertexShader"
				[fragmentShader]="fragmentShader"
				[uniforms]="uniforms"
				[depthWrite]="false"
				[depthTest]="false"
			/>
		</ngts-screen-quad>

		<!-- foreground 3D mesh to contrast orbiting against the clip-space background -->
		<ngt-mesh #foreground>
			<ngt-icosahedron-geometry *args="[1.1, 1]" />
			<ngt-mesh-standard-material color="#f8fafc" [roughness]="0.2" [metalness]="0.8" wireframe />
		</ngt-mesh>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtArgs, NgtsScreenQuad],
})
export class SceneGraph {
	protected readonly vertexShader = VERTEX_SHADER;
	protected readonly fragmentShader = FRAGMENT_SHADER;
	protected readonly uniforms = { uTime: { value: 0 } };

	private shaderRef = viewChild<ElementRef<THREE.ShaderMaterial>>('shader');
	private foregroundRef = viewChild<ElementRef<THREE.Mesh>>('foreground');

	constructor() {
		extend({ IcosahedronGeometry, Mesh, MeshStandardMaterial, ShaderMaterial });

		beforeRender(({ clock, delta }) => {
			const shader = this.shaderRef()?.nativeElement;
			if (shader) {
				shader.uniforms['uTime'].value = clock.elapsedTime;
			}

			const foreground = this.foregroundRef()?.nativeElement;
			if (foreground) {
				foreground.rotation.x += delta * 0.35;
				foreground.rotation.y += delta * 0.5;
			}
		});
	}
}
