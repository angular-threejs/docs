---
options:
    extends:
        - name: THREE.Group
          link: 'https://threejs.org/docs/index.html#api/en/objects/Group'
    properties:
        - name: color
          type: THREE.ColorRepresentation
          description: >-
              Color of the outline. Default: 'black'
        - name: opacity
          type: number
          description: >-
              Opacity of the outline material (0 to 1). Default: 1
        - name: transparent
          type: boolean
          description: >-
              Whether the outline material is transparent. Default: false
        - name: screenspace
          type: boolean
          description: >-
              Whether thickness is calculated in screen-space units rather than world units. Default: false
        - name: toneMapped
          type: boolean
          description: >-
              Whether the outline material is affected by renderer tone mapping. Default: true
        - name: polygonOffset
          type: boolean
          description: >-
              Whether to enable polygon offset on the outline material to prevent z-fighting. Default: false
        - name: polygonOffsetFactor
          type: number
          description: >-
              Polygon offset factor applied when polygonOffset is enabled. Default: 0
        - name: renderOrder
          type: number
          description: >-
              Render order override for the generated outline mesh. Default: 0
        - name: thickness
          type: number
          description: >-
              Thickness of the inverted-hull outline. Default: 0.05
        - name: angle
          type: number
          description: >-
              Crease angle threshold in radians for computing smoothed outline normals (0 skips creased normals). Default: Math.PI
---

`NgtsOutlines` is a port of [Drei's Outlines](https://drei.docs.pmnd.rs/abstractions/outlines) that renders an inverted-hull outline around its parent `THREE.Mesh`, `THREE.SkinnedMesh`, or `THREE.InstancedMesh`.

Requires `@pmndrs/vanilla` to be installed.

## Usage

```angular-ts
import { NgtsOutlines } from 'angular-three-soba/abstractions';
```

### Basic Mesh Outline

Place `<ngts-outlines>` as a direct child of the mesh you want to outline:

```angular-html
<ngt-mesh>
	<ngt-box-geometry />
	<ngt-mesh-standard-material color="orange" />
	<ngts-outlines [options]="{ color: '#38bdf8', thickness: 0.05 }" />
</ngt-mesh>
```

### Screenspace Thickness

Enable `screenspace: true` to keep outline thickness visually consistent regardless of camera distance:

```angular-html
<ngt-mesh>
	<ngt-torus-knot-geometry *args="[0.75, 0.25, 128, 32]" />
	<ngt-mesh-standard-material color="#f97316" />
	<ngts-outlines [options]="{ color: 'white', thickness: 4, screenspace: true, opacity: 0.9, transparent: true }" />
</ngt-mesh>
```

### Accessing the Underlying `OutlinesType`

`NgtsOutlines` exposes the underlying vanilla instance through its readonly `outlines` signal. Import `OutlinesType` as a type-only import from `angular-three-soba/vanilla-exports`:

```angular-ts
import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA, viewChild } from '@angular/core';
import { NgtsOutlines } from 'angular-three-soba/abstractions';
import type { OutlinesType } from 'angular-three-soba/vanilla-exports';

@Component({
	template: `
		<ngt-mesh>
			<ngt-sphere-geometry />
			<ngt-mesh-standard-material color="hotpink" />
			<ngts-outlines [options]="{ color: 'black', thickness: 0.05 }" />
		</ngt-mesh>
	`,
	imports: [NgtsOutlines],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OutlinedSphere {
	private outlinesComp = viewChild(NgtsOutlines);

	getOutlines(): OutlinesType | undefined {
		return this.outlinesComp()?.outlines();
	}
}
```

## Notes

- Non-indexed parent geometries are cloned before creased normal computation so your parent mesh's normals are never mutated in place.
- Borrowed parent geometries and `InstancedMesh.instanceMatrix` buffers are never disposed when `NgtsOutlines` rebuilds or destroys.
- Updating appearance options (`color`, `opacity`, `transparent`, `screenspace`, `toneMapped`, `polygonOffset`, `polygonOffsetFactor`, `renderOrder`, `thickness`) updates the outline material without regenerating geometry; changing `angle` or swapping the parent geometry regenerates the hull automatically.
