---
arguments:
    - name: uniforms
      type: 'TUniforms extends NgtsShaderMaterialUniforms'
      description: >-
          Plain object mapping uniform names to their initial values (numbers, booleans, vectors, colors, matrices, textures, typed arrays, arrays, or null).
      required: true
    - name: vertexShader
      type: string
      description: >-
          GLSL vertex shader source code.
      required: true
    - name: fragmentShader
      type: string
      description: >-
          GLSL fragment shader source code.
      required: true
    - name: onInit
      type: '(material: NgtsShaderMaterialInstance<TUniforms>) => void'
      description: >-
          Optional callback invoked on each created material instance during construction.
      required: false
returns:
    - type: 'NgtsShaderMaterialConstructor<TUniforms>'
      description: >-
          A THREE.ShaderMaterial subclass constructor with typed uniform getters/setters and a unique static key string.
---

`shaderMaterial` is a re-export and typed companion to [Drei's shaderMaterial](https://drei.docs.pmnd.rs/shaders/shader-material) that creates custom `THREE.ShaderMaterial` subclasses with typed uniform getter/setter properties and a unique static `key`.

Requires `@pmndrs/vanilla` to be installed.

## Usage

```angular-ts
import { extend } from 'angular-three';
import {
	shaderMaterial,
	type NgtsShaderMaterialElement,
	type NgtsShaderMaterialInstance,
} from 'angular-three-soba/shaders';
```

### Creating, Registering, and Typing a Custom Shader Material

1. Call `shaderMaterial(uniforms, vertexShader, fragmentShader, onInit?)` to create a material constructor.
2. Register the constructor with `extend(...)` so Angular Three can instantiate it in templates.
3. Augment `HTMLElementTagNameMap` using `NgtsShaderMaterialElement<typeof MyMaterial>` for full template type-checking of both `THREE.ShaderMaterial` properties and your custom uniforms.

```angular-ts
import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, viewChild } from '@angular/core';
import { beforeRender, extend, NgtArgs } from 'angular-three';
import {
	shaderMaterial,
	type NgtsShaderMaterialElement,
	type NgtsShaderMaterialInstance,
} from 'angular-three-soba/shaders';
import * as THREE from 'three';

const AuroraMaterial = shaderMaterial(
	{
		uTime: 0,
		uColorStart: new THREE.Color('#38bdf8'),
		uColorEnd: new THREE.Color('#c084fc'),
	},
	/* glsl */ `
        uniform float uTime;
        varying vec2 vUv;

        void main() {
            vUv = uv;
            vec3 pos = position;
            pos.z += sin(pos.x * 2.5 + uTime * 2.0) * 0.15;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
    `,
	/* glsl */ `
        uniform float uTime;
        uniform vec3 uColorStart;
        uniform vec3 uColorEnd;
        varying vec2 vUv;

        void main() {
            float wave = 0.5 + 0.5 * sin(vUv.x * 6.0 + uTime);
            vec3 color = mix(uColorStart, uColorEnd, wave);
            gl_FragColor = vec4(color, 1.0);
        }
    `,
);

extend({ AuroraMaterial });

declare global {
	interface HTMLElementTagNameMap {
		'ngt-aurora-material': NgtsShaderMaterialElement<typeof AuroraMaterial>;
	}
}

type AuroraMaterialInstance = NgtsShaderMaterialInstance<{
	uTime: number;
	uColorStart: THREE.Color;
	uColorEnd: THREE.Color;
}>;

@Component({
	template: `
		<ngt-mesh>
			<ngt-plane-geometry *args="[3, 2, 32, 32]" />
			<ngt-aurora-material #material [uColorStart]="'#38bdf8'" [uColorEnd]="'#c084fc'" />
		</ngt-mesh>
	`,
	imports: [NgtArgs],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuroraPlane {
	private materialRef = viewChild<ElementRef<AuroraMaterialInstance>>('material');

	constructor() {
		beforeRender(({ clock }) => {
			const material = this.materialRef()?.nativeElement;
			if (material) {
				material.uTime = clock.elapsedTime;
			}
		});
	}
}
```

### Using `onInit`

Pass an optional `onInit` callback as the fourth argument to configure material properties whenever a new instance is constructed:

```angular-ts
const AdditiveWaveMaterial = shaderMaterial({ uTime: 0 }, vertexShader, fragmentShader, (material) => {
	material.transparent = true;
	material.blending = THREE.AdditiveBlending;
	material.depthWrite = false;
});
```

## Exported Helper Types

`angular-three-soba/shaders` exports five utility types to keep custom shader materials strictly typed across TypeScript and Angular templates:

| Type                                       | Description                                                                                              |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| `NgtsShaderMaterialUniforms`               | Base record type for valid uniform maps accepted as the first argument to `shaderMaterial`.              |
| `NgtsShaderMaterialConstructor<TUniforms>` | Constructor type returned by `shaderMaterial<TUniforms>(...)`, including its static `key: string`.       |
| `NgtsShaderMaterialInstance<TUniforms>`    | Instance type of the created material (`THREE.ShaderMaterial & TUniforms`), useful for `viewChild` refs. |
| `NgtsShaderMaterialParameters<TUniforms>`  | Constructor parameter type combining `THREE.ShaderMaterialParameters` with `Partial<TUniforms>`.         |
| `NgtsShaderMaterialElement<TMaterial>`     | Angular Three custom element type (`NgtThreeElement<TMaterial>`) for augmenting `HTMLElementTagNameMap`. |
