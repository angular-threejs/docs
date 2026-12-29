---
options:
    extends:
        - name: THREE.Group
          link: 'https://threejs.org/docs/index.html#api/en/objects/Group'
    properties:
        - name: width
          type: boolean
          description: >-
              Constrain fit calculation to the X axis.
        - name: height
          type: boolean
          description: >-
              Constrain fit calculation to the Y axis.
        - name: depth
          type: boolean
          description: >-
              Constrain fit calculation to the Z axis.
        - name: sourceBounds
          type: THREE.Box3
          description: >-
              Explicit source bounds to measure instead of computing bounds from projected children.
        - name: into
          type: NgtsResizeInto
          description: >-
              Target size or bounds to fit into. When a Box3 or Object3D is passed, only its size is matched. Default: 1
        - name: center
          type: boolean
          description: >-
              Centers the resized content around the local origin. Default: false
        - name: precise
          type: boolean
          description: >-
              Uses precise bounding box calculation via Box3.setFromObject. Default: true
        - name: cacheKey
          type: unknown
          description: >-
              Optional cache key to force re-measurement when changed.
outputs:
    - name: resize
      type: NgtsResizeState
      description: >-
          Emits a snapshot of measured bounds, size, and applied scale after resizing.
---

`NgtsResize` is a port of [Drei's Resize](https://drei.docs.pmnd.rs/staging/resize) that uniformly scales its projected children to fit within a target size or bounding volume while preserving aspect ratio.

## Usage

```angular-ts
import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { NgtArgs } from 'angular-three';
import { NgtsResize, type NgtsResizeState } from 'angular-three-soba/staging';

@Component({
	template: `
		<ngts-resize [options]="{ into: 2, center: true }" (resize)="onResize($event)">
			<ngt-mesh [position]="[1.5, 0.5, 0]">
				<ngt-box-geometry *args="[4, 2, 1]" />
				<ngt-mesh-standard-material color="coral" />
			</ngt-mesh>
		</ngts-resize>
	`,
	imports: [NgtArgs, NgtsResize],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Scene {
	onResize(state: NgtsResizeState) {
		console.log('computed scale:', state.scale, 'source size:', state.size);
	}
}
```

### Constraining Specific Axes

When none of `width`, `height`, or `depth` are set, `NgtsResize` fits across all three axes. Specify one or more axis flags to compute the uniform scale only against those axes:

```angular-html
<!-- fit strictly to a height of 2 units while scaling X and Z proportionally -->
<ngts-resize [options]="{ height: true, into: 2, center: true }">
	<ngt-mesh>
		<ngt-box-geometry *args="[4, 1, 1]" />
		<ngt-mesh-standard-material />
	</ngt-mesh>
</ngts-resize>
```

## Types

### `NgtsResizeInto`

```ts
type NgtsResizeInto = number | NgtVector3 | THREE.Box3 | THREE.Object3D;
```

- `number`: Fits into a cube of `[n, n, n]`.
- `NgtVector3`: Fits into explicit `[x, y, z]` target dimensions (tuple or `THREE.Vector3`).
- `THREE.Box3` / `THREE.Object3D`: Matches the target's dimensions only (positioning remains controlled by `NgtsResize`'s outer group and `center` option).

### `NgtsResizeState`

| Property | Type            | Description                               |
| -------- | --------------- | ----------------------------------------- |
| `bounds` | `THREE.Box3`    | Measured local bounding box before scale  |
| `size`   | `THREE.Vector3` | Measured local size before scale          |
| `scale`  | `number`        | Uniform scale applied to the middle group |

## View References

| Property    | Type                              | Description                                                      |
| ----------- | --------------------------------- | ---------------------------------------------------------------- |
| `groupRef`  | `Signal<ElementRef<THREE.Group>>` | Outer group owning user-provided `THREE.Group` transform options |
| `middleRef` | `Signal<ElementRef<THREE.Group>>` | Middle group owning the computed uniform scale and center offset |
| `innerRef`  | `Signal<ElementRef<THREE.Group>>` | Inner group containing the projected children being measured     |
