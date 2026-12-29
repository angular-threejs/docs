---
options:
    extends:
        - name: THREE.Group
          link: 'https://threejs.org/docs/index.html#api/en/objects/Group'
    properties:
        - name: scale
          type: number
          description: >-
              Screen-space size in CSS pixels per local unit. Default: 1
---

`NgtsScreenSizer` is a port of [Drei's ScreenSizer](https://drei.docs.pmnd.rs/abstractions/screen-sizer) that scales its projected children every frame using `calculateScaleFactor` so one local unit matches `scale` CSS pixels on screen. It compensates for camera distance, zoom, and any inherited parent scale (including non-uniform parent transforms), making it ideal for constant-size gizmos, pins, and markers.

## Usage

```angular-ts
import { NgtsScreenSizer } from 'angular-three-soba/abstractions';
```

### Pixel-Sized Geometry (`scale: 1`)

With the default `scale: 1`, 1 local unit equals 1 CSS pixel on screen:

```angular-html
<ngts-screen-sizer [options]="{ scale: 1, position: [1.5, 1, 0] }">
	<ngt-mesh>
		<ngt-box-geometry *args="[60, 60, 60]" />
		<ngt-mesh-standard-material color="#38bdf8" />
	</ngt-mesh>
</ngts-screen-sizer>
```

### Unit Geometry with Custom `scale`

Alternatively, keep unit-sized geometry and set `scale` to the desired pixel size per unit:

```angular-html
<ngts-screen-sizer [options]="{ scale: 40, position: [0, 1, 0] }">
	<ngt-mesh>
		<ngt-box-geometry />
		<ngt-mesh-basic-material color="hotpink" />
	</ngt-mesh>
</ngts-screen-sizer>
```

## Public Signals

| Signal     | Type                              | Description                                        |
| ---------- | --------------------------------- | -------------------------------------------------- |
| `groupRef` | `Signal<ElementRef<THREE.Group>>` | Reference to the dynamically scaled `THREE.Group`. |

## Notes

- The `scale` property is omitted from the forwarded `THREE.Group` options because `NgtsScreenSizer` updates `group.scale` every frame in `beforeRender`.
- Works with both perspective and orthographic cameras via `calculateScaleFactor` from `angular-three-soba/misc`.
