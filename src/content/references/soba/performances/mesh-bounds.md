---
arguments:
    - name: raycaster
      type: THREE.Raycaster
      description: >-
          Raycaster used to test intersection against the mesh bounding sphere.
      required: true
    - name: intersects
      type: 'THREE.Intersection[]'
      description: >-
          Output array populated with the bounding-sphere hit when intersected.
      required: true
returns:
    - type: void
      description: >-
          Pushes a single bounding-sphere intersection onto intersects when hit within raycaster near and far bounds.
---

`meshBounds` is a port of [Drei's meshBounds](https://drei.docs.pmnd.rs/performances/mesh-bounds) that replaces per-triangle mesh raycasting with a fast bounding-sphere intersection check.

## Usage

Bind `meshBounds` directly to a mesh's `[raycast]` property:

```angular-ts
import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA, signal } from '@angular/core';
import { NgtArgs } from 'angular-three';
import { meshBounds } from 'angular-three-soba/performances';

@Component({
	template: `
		<ngt-mesh [raycast]="meshBounds" (pointerover)="hovered.set(true)" (pointerout)="hovered.set(false)">
			<ngt-torus-knot-geometry *args="[1, 0.35, 256, 32]" />
			<ngt-mesh-standard-material [color]="hovered() ? 'hotpink' : 'royalblue'" />
		</ngt-mesh>
	`,
	imports: [NgtArgs],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Scene {
	protected readonly meshBounds = meshBounds;
	protected hovered = signal(false);
}
```

## Signature

```ts
function meshBounds(this: THREE.Mesh, raycaster: THREE.Raycaster, intersects: THREE.Intersection[]): void;
```

## How It Works

- Returns early if the mesh has no `material` or `geometry`, if `matrixWorld` is non-invertible, or if the computed `boundingSphere` has a non-positive or non-finite radius.
- Lazily calls `geometry.computeBoundingSphere()` when `geometry.boundingSphere` is `null`.
- Transforms `raycaster.ray` into the mesh's local space using the inverse `matrixWorld`, intersects against `geometry.boundingSphere`, and transforms the hit point back to world space.
- Filters out intersections outside `raycaster.near` and `raycaster.far` before pushing `{ distance, point, object: this }` onto `intersects`.
- Ideal for dense high-polygon meshes where approximate hover/click bounds are sufficient; for exact triangle hits on complex geometry, use [NgtsBVH](/reference/soba/performances/bvh/) instead.
