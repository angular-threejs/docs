---
options:
    extends:
        - name: THREE.Group
          link: 'https://threejs.org/docs/index.html#api/en/objects/Group'
    properties:
        - name: depth
          type: number
          description: >-
              Distance in front of the camera along the view direction. Positive values place content in front of the camera. Default: 1
---

`NgtsScreenSpace` is a port of [Drei's ScreenSpace](https://drei.docs.pmnd.rs/abstractions/screen-space) that locks its projected children to the active camera's world pose every frame at a fixed `depth` in front of the camera. It automatically compensates for transformed parent groups so HUD badges, view-locked indicators, and overlays remain anchored to the viewport while orbiting or moving the camera.

## Usage

```angular-ts
import { NgtsScreenSpace } from 'angular-three-soba/abstractions';
```

```angular-html
<ngts-screen-space [options]="{ depth: 4 }">
	<ngt-mesh [position]="[1.2, 0.75, 0]">
		<ngt-octahedron-geometry *args="[0.28, 0]" />
		<ngt-mesh-standard-material color="#38bdf8" />
	</ngt-mesh>
</ngts-screen-space>
```

## Depth Sign Convention

Positive `depth` values place children **in front of the camera** by applying `[position.z]="-depth"` on the inner offset group (default `depth: 1`).

:::note

This positive-forward convention differs from Drei's `-1` default. Increase `depth` to push the screen-space content further away from the camera along its view axis.

:::

## Public Signals

| Signal     | Type                              | Description                                         |
| ---------- | --------------------------------- | --------------------------------------------------- |
| `groupRef` | `Signal<ElementRef<THREE.Group>>` | Reference to the outer camera-locked `THREE.Group`. |
| `innerRef` | `Signal<ElementRef<THREE.Group>>` | Reference to the inner depth-offset `THREE.Group`.  |
