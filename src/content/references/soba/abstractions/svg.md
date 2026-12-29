---
inputs:
    - name: src
      type: 'NgtsSVGSource | SVGResult'
      description: >-
          SVG source to render: a URL string, inline { svg: string } markup, a pre-parsed SVGResult, or nullish to render an empty group.
      required: true
options:
    extends:
        - name: THREE.Group
          link: 'https://threejs.org/docs/index.html#api/en/objects/Group'
    properties:
        - name: skipFills
          type: boolean
          description: >-
              When true, skips generating fill meshes for SVG paths. Default: false
        - name: skipStrokes
          type: boolean
          description: >-
              When true, skips generating stroke meshes for SVG paths. Default: false
        - name: fillOpacity
          type: number
          description: >-
              Optional opacity override (0 to 1) applied to internally created fill materials.
        - name: strokeOpacity
          type: number
          description: >-
              Optional opacity override (0 to 1) applied to internally created stroke materials.
        - name: fillMaterial
          type: THREE.Material
          description: >-
              Caller-owned material used for all fill meshes instead of internally created materials. Never mutated or disposed by NgtsSVG.
        - name: strokeMaterial
          type: THREE.Material
          description: >-
              Caller-owned material used for all stroke meshes instead of internally created materials. Never mutated or disposed by NgtsSVG.
        - name: curveSegments
          type: number
          description: >-
              Number of curve segments passed to THREE.ShapeGeometry for fill shapes. Default: 12
        - name: depth
          type: "'renderOrder' | 'offset'"
          description: >-
              Layer ordering strategy for overlapping SVG paths. 'renderOrder' assigns ascending renderOrder with transparent materials and depthWrite: false; 'offset' offsets each layer along Z by layerIndex * 0.001 with depthWrite: true. Default: 'renderOrder'
---

`NgtsSVG` renders SVG URLs, inline `{ svg: string }` markup, or pre-parsed `SVGResult` objects (such as those loaded with [`svgResource`](/reference/soba/loaders/svg-resource/)) as planar Three.js fill (`THREE.ShapeGeometry`) and stroke (`SVGLoader.pointsToStroke`) meshes inside a Y-flipped group.

## Usage

```angular-ts
import { NgtsSVG } from 'angular-three-soba/abstractions';
```

### Loading from a URL

```angular-html
<ngts-svg src="/assets/logo.svg" [options]="{ scale: 0.01, depth: 'renderOrder' }" />
```

### Inline SVG Markup

Pass `{ svg: string }` to parse inline SVG markup directly without network requests:

```angular-ts
badgeSvg = {
	svg: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#38bdf8" stroke="#f8fafc" stroke-width="6" /></svg>',
};
```

```angular-html
<ngts-svg [src]="badgeSvg" [options]="{ scale: 0.02, fillOpacity: 0.9 }" />
```

### Pre-parsed `SVGResult`

Pass a pre-parsed `SVGResult` from [`svgResource`](/reference/soba/loaders/svg-resource/) or `SVGLoader.parse()` to skip internal loading:

```angular-html
@if (svg.value(); as parsed) {
	<ngts-svg [src]="parsed" [options]="{ scale: 0.01, depth: 'offset' }" />
}
```

### Pointer Events & Projected Content

`NgtsSVG` composes [`NgtObjectEvents`](/reference/core/object-events/) as a host directive and projects `<ng-content />` into its outer `THREE.Group`, so you can handle pointer events or attach child scene objects directly:

```angular-html
<ngts-svg
	src="/assets/badge.svg"
	[options]="{ scale: 0.015, fillOpacity: hovered() ? 1 : 0.7 }"
	(pointerover)="hovered.set(true)"
	(pointerout)="hovered.set(false)"
>
	<ngt-point-light [position]="[0, 0, 2]" [intensity]="1.5" />
</ngts-svg>
```

## Public Signals

| Signal     | Type                              | Description                                                                   |
| ---------- | --------------------------------- | ----------------------------------------------------------------------------- |
| `groupRef` | `Signal<ElementRef<THREE.Group>>` | Reference to the outer wrapper `THREE.Group`.                                 |
| `meshes`   | `Signal<readonly THREE.Mesh[]>`   | Current planar fill and stroke meshes rendered inside the Y-flipped subgroup. |

## Notes

- **Resource ownership:** `NgtsSVG` automatically disposes all internally generated `BufferGeometry` and `MeshBasicMaterial` instances whenever inputs change or the component is destroyed. Caller-owned `fillMaterial` and `strokeMaterial` instances are never mutated in place and never disposed by `NgtsSVG` — dispose them yourself when no longer needed.
- **Y-axis orientation:** SVG coordinates increase downward while Three.js Y increases upward, so `NgtsSVG` automatically wraps generated meshes in an inner `<ngt-group [scale.y]="-1">`.
