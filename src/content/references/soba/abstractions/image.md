---
inputs:
    - name: url
      type: 'string | undefined'
      description: >-
          Optional texture URL to load via textureResource when texture is not provided.
      required: false
    - name: texture
      type: 'THREE.Texture | null'
      description: >-
          Direct THREE.Texture instance. Takes precedence over url and skips URL loading. Default: null
      required: false
options:
    extends:
        - name: THREE.Mesh
          link: 'https://threejs.org/docs/index.html#api/en/objects/Mesh'
    properties:
        - name: segments
          type: number
          description: >-
              Number of width and height segments for the default plane geometry. Default: 1
        - name: scale
          type: 'number | [number, number]'
          description: >-
              Uniform or 2D [width, height] scale of the image plane. Default: 1
        - name: geometry
          type: THREE.BufferGeometry
          description: >-
              Optional caller-owned geometry replacing the default plane geometry. Never disposed by NgtsImage.
        - name: color
          type: THREE.ColorRepresentation
          description: >-
              Tint color multiplied with the sampled image texture. Default: 'white'
        - name: zoom
          type: number
          description: >-
              Cover zoom factor (values >= 1 zoom in around the center). Default: 1
        - name: radius
          type: number
          description: >-
              Rounded corner radius in plane-scale units. Default: 0
        - name: grayscale
          type: number
          description: >-
              Grayscale blend factor from 0 (full color) to 1 (grayscale). Default: 0
        - name: toneMapped
          type: boolean
          description: >-
              Whether the material is affected by renderer tone mapping. Default: true
        - name: transparent
          type: boolean
          description: >-
              Explicit transparency override. Default: radius > 0 || opacity < 1
        - name: opacity
          type: number
          description: >-
              Opacity multiplier from 0 to 1. Default: 1
        - name: side
          type: THREE.Side
          description: >-
              Which face side to render. Default: THREE.FrontSide
---

`NgtsImage` is a port of [Drei's Image](https://drei.docs.pmnd.rs/abstractions/image) that renders a cover-fitted image plane using [`ImageMaterial`](/reference/soba/shaders/image-material/). It supports loading textures from a URL via `textureResource` or binding an existing `THREE.Texture` directly, with built-in aspect-ratio cover fitting, rounded corners, tinting, grayscale, zoom, and optional custom geometry.

Requires `@pmndrs/vanilla` to be installed.

## Usage

```angular-ts
import { NgtsImage } from 'angular-three-soba/abstractions';
```

### Loading from a URL

```angular-html
<ngts-image url="/photo.jpg" [options]="{ scale: [4, 3], radius: 0.2, zoom: 1.1 }" />
```

### Passing a Direct `THREE.Texture`

Bind `[texture]` to render a `THREE.CanvasTexture`, `THREE.VideoTexture`, or preloaded `THREE.Texture`. When `[texture]` is non-null, it takes precedence over `url` and skips URL loading completely:

```angular-html
<ngts-image [texture]="myTexture()" [options]="{ scale: [3, 2], grayscale: 0.5, opacity: 0.9 }" />
```

### Pointer Events

`NgtsImage` composes [`NgtObjectEvents`](/reference/core/object-events/) as a host directive, so you can bind standard pointer and wheel events (`click`, `pointerover`, `pointerout`, etc.) directly on `<ngts-image>`:

```angular-html
<ngts-image
	url="/poster.jpg"
	[options]="{ scale: [2.5, 3.5], zoom: hovered() ? 1.15 : 1, grayscale: hovered() ? 0 : 0.6 }"
	(pointerover)="hovered.set(true)"
	(pointerout)="hovered.set(false)"
/>
```

## Public Signals

| Signal        | Type                                                                  | Description                                                                                        |
| ------------- | --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `meshRef`     | `Signal<ElementRef<THREE.Mesh> \| undefined>`                         | Reference to the underlying `THREE.Mesh` once a texture is resolved.                               |
| `materialRef` | `Signal<ElementRef<InstanceType<typeof ImageMaterial>> \| undefined>` | Reference to the underlying [`ImageMaterial`](/reference/soba/shaders/image-material/) instance.   |
| `error`       | `Signal<Error \| undefined>`                                          | Texture loading error when loading via `url`; always `undefined` when a direct `texture` is given. |

## Notes

- **Resource ownership:** Caller-owned `texture` and `options.geometry` instances are never disposed by `NgtsImage`. Dispose any `THREE.Texture` or `THREE.BufferGeometry` you create yourself (for example, in `DestroyRef.onDestroy`).
- **Mesh props:** `scale`, `geometry`, and `material` are managed internally by `NgtsImage` and omitted from forwarded `THREE.Mesh` options.
- **Transparency:** When `options.transparent` is not explicitly set, `NgtsImage` automatically enables transparency whenever `radius > 0 || opacity < 1`.
