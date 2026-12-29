---
---

`ImageMaterial` is a `THREE.ShaderMaterial` constructor built with [`shaderMaterial`](/reference/soba/shaders/shader-material/) for rendering cover-fitted images with tinting, zoom, grayscale blending, opacity, and anti-aliased SDF rounded corners.

It is the underlying material used by [`NgtsImage`](/reference/soba/abstractions/image/) and is exported directly from `angular-three-soba/shaders` when you want to attach `<ngt-image-material>` to your own meshes or custom geometries.

Requires `@pmndrs/vanilla` to be installed.

## Usage

Register `ImageMaterial` with `extend(...)` so Angular Three can instantiate `<ngt-image-material>` in templates:

```angular-ts
import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { extend, NgtArgs } from 'angular-three';
import { textureResource } from 'angular-three-soba/loaders';
import { ImageMaterial } from 'angular-three-soba/shaders';
import { Mesh, PlaneGeometry } from 'three';

@Component({
	template: `
		@if (texture.value(); as map) {
			<ngt-mesh [scale]="[3, 2, 1]">
				<ngt-plane-geometry *args="[1, 1]" />
				<ngt-image-material
					[map]="map"
					[scale]="[3, 2]"
					[imageBounds]="[map.image.width, map.image.height]"
					[radius]="0.15"
					[zoom]="1.1"
					transparent
				/>
			</ngt-mesh>
		}
	`,
	imports: [NgtArgs],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CoverImage {
	protected texture = textureResource(() => '/photo.jpg');

	constructor() {
		extend({ ImageMaterial, Mesh, PlaneGeometry });
	}
}
```

### Template Typing

Importing from `angular-three-soba/shaders` automatically augments `HTMLElementTagNameMap` with `'ngt-image-material': NgtImageMaterial`, giving full template type-checking for all `THREE.ShaderMaterial` properties and `ImageMaterialUniforms`.

## Uniforms (`ImageMaterialUniforms`)

| Name          | Type                    | Default   | Description                                                                                                 |
| ------------- | ----------------------- | --------- | ----------------------------------------------------------------------------------------------------------- |
| `color`       | `THREE.Color`           | `'white'` | Tint color multiplied with the sampled image texture. Accepts any `THREE.ColorRepresentation` in templates. |
| `scale`       | `THREE.Vector2`         | `[1, 1]`  | Plane dimensions used to compute cover-fit aspect ratio and rounded corner SDF half-extents.                |
| `imageBounds` | `THREE.Vector2`         | `[1, 1]`  | Natural width and height of the source texture used for cover-fit UV scaling.                               |
| `radius`      | `number`                | `0`       | Rounded corner radius in plane-scale units, clamped in GLSL to half the smaller `scale` dimension.          |
| `map`         | `THREE.Texture \| null` | `null`    | Source `THREE.Texture` sampled by the fragment shader.                                                      |
| `zoom`        | `number`                | `1`       | Cover zoom factor around the center; clamped to `>= 1` in GLSL (`max(zoom, 1.0)`).                          |
| `grayscale`   | `number`                | `0`       | Grayscale blend factor in `[0, 1]` using Rec. 709 luminance weights (clamped in GLSL).                      |
| `opacity`     | `number`                | `1`       | Opacity multiplier applied to the sampled texture alpha.                                                    |

## Transparency Requirement

Unlike [`NgtsImage`](/reference/soba/abstractions/image/), which automatically enables transparency when `radius > 0` or `opacity < 1`, raw `<ngt-image-material>` leaves `THREE.ShaderMaterial.transparent` at `false` by default.

Always add `transparent` (or `[transparent]="true"`) when using `radius > 0`, `opacity < 1`, or a texture containing an alpha channel so Three.js blends the antialiased corner mask and alpha channel properly:

```angular-html
<ngt-image-material [map]="map" [scale]="[3, 2]" [radius]="0.2" [opacity]="0.85" transparent />
```

## Exported Types

| Type                    | Description                                                                                                                              |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `ImageMaterialUniforms` | Interface defining the 8 typed uniforms exposed as getter/setter properties on `ImageMaterial`.                                          |
| `NgtImageMaterial`      | Angular Three custom element type (`NgtsShaderMaterialElement<typeof ImageMaterial>`) for `HTMLElementTagNameMap['ngt-image-material']`. |
