---
inputs:
    - name: attach
      type: NgtAttachable
      description: >-
          Defines how the geometry attaches to its parent. Default: 'geometry'
      required: false
options:
    properties:
        - name: width
          type: number
          description: >-
              Width of the box along the X-axis. Default: 1
        - name: height
          type: number
          description: >-
              Height of the box along the Y-axis. Default: 1
        - name: depth
          type: number
          description: >-
              Depth of the box along the Z-axis. Default: 1
        - name: radius
          type: number
          description: >-
              Radius of the rounded corners, clamped to half the smallest box dimension. Default: 0.05
        - name: smoothness
          type: number
          description: >-
              Number of curve segments for corner smoothness. Default: 4
        - name: bevelSegments
          type: number
          description: >-
              Number of bevel segments applied to the rounded edges. Default: 4
        - name: steps
          type: number
          description: >-
              Number of extrusion steps along the depth. Default: 1
        - name: creaseAngle
          type: number
          description: >-
              Angle threshold in radians for toCreasedNormals calculation. Default: 0.4
---

`NgtsRoundedBoxGeometry` is a standalone geometry component producing a centered rounded-box `THREE.ExtrudeGeometry` with creased normals. Attach it directly to `<ngt-mesh>`, `<ngt-instanced-mesh>`, or any custom Three.js object that accepts a geometry.

If you want a ready-made mesh wrapper with pointer events, see [`NgtsRoundedBox`](/reference/soba/abstractions/rounded-box/).

## Usage

```angular-ts
import { NgtsRoundedBoxGeometry } from 'angular-three-soba/abstractions';
```

### Attaching to a Mesh

```angular-html
<ngt-mesh>
	<ngts-rounded-box-geometry [options]="{ width: 2, height: 1, depth: 1, radius: 0.15 }" />
	<ngt-mesh-standard-material color="orange" [roughness]="0.3" [metalness]="0.2" />
</ngt-mesh>
```

### Sharing with an Instanced Mesh

```angular-html
<ngt-instanced-mesh #instanced *args="[undefined, undefined, count]">
	<ngts-rounded-box-geometry [options]="{ width: 0.8, height: 0.8, depth: 0.8, radius: 0.14, smoothness: 4 }" />
	<ngt-mesh-standard-material [roughness]="0.25" [metalness]="0.35" />
</ngt-instanced-mesh>
```

## Public Signals

| Signal        | Type                                                     | Description                                          |
| ------------- | -------------------------------------------------------- | ---------------------------------------------------- |
| `geometryRef` | `Signal<ElementRef<THREE.ExtrudeGeometry> \| undefined>` | Reference to the underlying `THREE.ExtrudeGeometry`. |

## Geometry Behavior

- **Centering and creased normals:** Whenever geometry parameters or `creaseAngle` change, `NgtsRoundedBoxGeometry` automatically calls `geometry.center()` and `toCreasedNormals(geometry, creaseAngle)` (from `three-stdlib`) so bevels shade smoothly while flat faces remain crisp.
- **Safe radius clamping:** `radius` is clamped to `[0, Math.min(width, height, depth) / 2]` so oversized corner radii never invert the extrusion. When `radius <= 0`, beveling is disabled and a sharp box extrusion is generated.
