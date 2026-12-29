---
options:
    extends:
        - name: THREE.Mesh
          link: 'https://threejs.org/docs/index.html#api/en/objects/Mesh'
---

`NgtsScreenQuad` is a port of [Drei's ScreenQuad](https://drei.docs.pmnd.rs/shapes/screen-quad) that renders a fullscreen 3-vertex clip-space triangle with frustum culling disabled (`frustumCulled: false`), ideal for fullscreen GLSL shader backgrounds and post-processing passes.

Because `NgtsScreenQuad` owns and manages the clip-space triangle geometry and disables frustum culling, `geometry` and `frustumCulled` are omitted from `NgtsScreenQuadOptions` (`Omit<Partial<NgtThreeElements['ngt-mesh']>, 'geometry' | 'frustumCulled'>`).

## Usage

```angular-ts
import { NgtsScreenQuad } from 'angular-three-soba/abstractions';
```

Project a `<ngt-shader-material>` (or custom shader material) whose vertex shader outputs clip-space coordinates directly:

```angular-ts
import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { extend } from 'angular-three';
import { NgtsScreenQuad } from 'angular-three-soba/abstractions';
import { ShaderMaterial } from 'three';

@Component({
	template: `
		<ngts-screen-quad [options]="{ renderOrder: -1 }">
			<ngt-shader-material
				[vertexShader]="vertexShader"
				[fragmentShader]="fragmentShader"
				[depthWrite]="false"
				[depthTest]="false"
			/>
		</ngts-screen-quad>
	`,
	imports: [NgtsScreenQuad],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FullscreenGradient {
	protected vertexShader = /* glsl */ `
        varying vec2 vUv;

        void main() {
            vUv = uv;
            gl_Position = vec4(position.xy, 0.0, 1.0);
        }
    `;

	protected fragmentShader = /* glsl */ `
        varying vec2 vUv;

        void main() {
            gl_FragColor = vec4(vUv, 0.75, 1.0);
        }
    `;

	constructor() {
		extend({ ShaderMaterial });
	}
}
```

## Clip-Space Triangle Geometry

`NgtsScreenQuad` creates a single oversized 3-vertex triangle covering the entire clip-space viewport `[-1, 1] x [-1, 1]` with zero diagonal seam:

- Positions: `(-1, -1, 0)`, `(3, -1, 0)`, `(-1, 3, 0)`
- UVs: `(0, 0)`, `(2, 0)`, `(0, 2)` (interpolating to `[0, 1]` across the visible screen)

Your vertex shader **must** output `gl_Position = vec4(position.xy, 0.0, 1.0);` directly without multiplying by `modelViewMatrix` or `projectionMatrix`.

When rendering a fullscreen background behind 3D scene objects, set `[depthWrite]="false"` and `[depthTest]="false"` on the shader material and a low `renderOrder` (such as `-1`) on `<ngts-screen-quad>`.

## Public Signals

| Signal    | Type                             | Description                                          |
| --------- | -------------------------------- | ---------------------------------------------------- |
| `meshRef` | `Signal<ElementRef<THREE.Mesh>>` | Reference to the underlying fullscreen `THREE.Mesh`. |

## Disposal

The internal 3-vertex `THREE.BufferGeometry` is created once per component instance and automatically disposed when `NgtsScreenQuad` is destroyed.
