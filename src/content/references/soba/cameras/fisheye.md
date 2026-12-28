---
options:
    extends:
        - name: THREE.Group
          link: 'https://threejs.org/docs/index.html#api/en/objects/Group'
    properties:
        - name: resolution
          type: number
          description: >-
              Resolution in pixels of the internal cube render target. Default: 896
        - name: segments
          type: number
          description: >-
              Subdivision segments for the fisheye projection sphere geometry. Default: 64
        - name: zoom
          type: number
          description: >-
              Fisheye lens zoom factor. Default: 0
        - name: renderPriority
          type: number
          description: >-
              Render loop priority for the fisheye pass (clamped to >= 1 so it replaces Angular Three's default render pass). Default: 1
---

`NgtsFisheye` is a port of [Drei's Fisheye](https://drei.docs.pmnd.rs/cameras/fisheye) that renders your scene through a fisheye lens using a `THREE.CubeCamera` projected onto an orthographic sphere, while automatically remapping pointer raycasting to match the distorted projection.

Requires `@pmndrs/vanilla` to be installed.

## Usage

```angular-ts
import { NgtsFisheye } from 'angular-three-soba/cameras';
```

### Basic Fisheye Lens

```angular-html
<ngts-fisheye [options]="{ zoom: 0, resolution: 512, segments: 64 }">
	<ngt-mesh>
		<ngt-torus-geometry *args="[1, 0.3, 24, 64]" />
		<ngt-mesh-normal-material />
	</ngt-mesh>
</ngts-fisheye>
```

### Interactive Pointer Events Through the Lens

`NgtsFisheye` overrides `store.events.compute` so pointer rays reflect off the fisheye sphere and rays outside the circular projection are discarded. Standard Angular Three pointer events work out of the box on meshes inside the scene:

```angular-html
<ngts-fisheye [options]="{ zoom: 0.15, resolution: 768 }">
	<ngt-mesh [scale]="hovered() ? 1.25 : 1" (pointerover)="hovered.set(true)" (pointerout)="hovered.set(false)">
		<ngt-box-geometry />
		<ngt-mesh-standard-material [color]="hovered() ? '#38bdf8' : '#ff595e'" />
	</ngt-mesh>
</ngts-fisheye>
```

## Notes

- `NgtsFisheye` schedules its own `beforeRender` pass with priority `Math.max(1, renderPriority)` so it takes over rendering from Angular Three's default pass.
- Updating `resolution` resizes the cube render target in place and updating `zoom` updates the lens without recreating the cube camera; changing `segments` recreates the `Fisheye` instance and disposes the previous GPU resources.
- The underlying `Fisheye` instance is exposed as the readonly `fisheye` signal on `NgtsFisheye`.
