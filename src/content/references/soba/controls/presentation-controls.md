---
options:
    extends:
        - name: THREE.Group
          link: 'https://threejs.org/docs/index.html#api/en/objects/Group'
    properties:
        - name: enabled
          type: boolean
          description: >-
              Whether pointer drag interaction is enabled. Default: true
        - name: snap
          type: 'boolean | number'
          description: >-
              Snap back to the resting rotation on release. Pass a number to customize the snap-back damping duration in seconds. Default: false
        - name: global
          type: boolean
          description: >-
              When true, dragging anywhere on the target element rotates the content. When false, dragging only begins when pressing on projected children. Default: false
        - name: domElement
          type: HTMLElement
          description: >-
              Custom DOM element to attach pointer listeners, cursor styles, and touch-action none to. Defaults to the connected event target or renderer canvas element.
        - name: cursor
          type: boolean
          description: >-
              Whether to apply grab and grabbing cursor styles to the target element. Default: true
        - name: speed
          type: number
          description: >-
              Angular rotation speed multiplier for pointer drags. Default: 1
        - name: zoom
          type: number
          description: >-
              Uniform scale applied to the inner group while dragging, damping back to 1 on release. Default: 1
        - name: rotation
          type: '[number, number, number]'
          description: >-
              Resting Euler rotation [x, y, z] in radians, replacing the inherited THREE.Group rotation property. Default: [0, 0, 0]
        - name: polar
          type: '[number, number]'
          description: >-
              Vertical (X-axis) rotation bounds [min, max] in radians relative to rotation[0]. Default: [0, Math.PI / 2]
        - name: azimuth
          type: '[number, number]'
          description: >-
              Horizontal (Y-axis) rotation bounds [min, max] in radians relative to rotation[1]. Default: [-Infinity, Infinity]
        - name: damping
          type: number
          description: >-
              Damping duration in seconds for rotation and zoom smoothing. Default: 0.25
outputs:
    - name: start
      type: PointerEvent
      description: >-
          Emits when a pointer drag begins.
    - name: end
      type: PointerEvent
      description: >-
          Emits when a pointer drag ends or loses pointer capture.
---

`NgtsPresentationControls` is a port of [Drei's PresentationControls](https://drei.docs.pmnd.rs/controls/presentation-controls) that rotates its projected 3D content via pointer drags with smooth damping, polar and azimuth bounds, optional snap-back, and drag zoom while leaving the scene camera untouched.

## Peer Dependencies

`NgtsPresentationControls` requires `maath` for damped rotation and scale interpolation:

```bash
npm install maath
# yarn add maath
# pnpm add maath
```

## Usage

```angular-ts
import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { NgtsPresentationControls } from 'angular-three-soba/controls';

@Component({
	template: `
		<ngts-presentation-controls
			[options]="{
				global: true,
				snap: true,
				speed: 1.5,
				zoom: 1.05,
				rotation: [0, -0.4, 0],
				polar: [-Math.PI / 4, Math.PI / 4],
				azimuth: [-Math.PI / 2, Math.PI / 2],
			}"
			(start)="onDragStart($event)"
			(end)="onDragEnd($event)"
		>
			<ngt-mesh>
				<ngt-box-geometry />
				<ngt-mesh-standard-material color="coral" />
			</ngt-mesh>
		</ngts-presentation-controls>
	`,
	imports: [NgtsPresentationControls],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Scene {
	protected readonly Math = Math;

	onDragStart(event: PointerEvent) {
		console.log('drag started', event.pointerId);
	}

	onDragEnd(event: PointerEvent) {
		console.log('drag ended', event.pointerId);
	}
}
```

### Custom Snap-Back Duration

Pass a numeric duration (in seconds) to `snap` to use a different damping speed when springing back to the resting `rotation` on release:

```angular-html
<ngts-presentation-controls [options]="{ snap: 0.15, damping: 0.25 }">
	<ngt-mesh>
		<ngt-box-geometry />
		<ngt-mesh-standard-material />
	</ngt-mesh>
</ngts-presentation-controls>
```

## View References

| Property   | Type                              | Description                                                                 |
| ---------- | --------------------------------- | --------------------------------------------------------------------------- |
| `groupRef` | `Signal<ElementRef<THREE.Group>>` | Outer group receiving inherited `THREE.Group` options (except `rotation`)   |
| `innerRef` | `Signal<ElementRef<THREE.Group>>` | Inner group receiving damped drag rotation and drag `zoom` scale transforms |

## Notes

- `NgtsPresentationControlsOptions` omits `rotation` from `NgtThreeElements['ngt-group']` and defines `rotation` as the resting `[number, number, number]` Euler tuple applied to `innerRef`.
- Avoid mounting competing camera drag controls (such as `NgtsOrbitControls`) on the same canvas when `global: true` is enabled.
- Automatically manages `touch-action: none` leases and LIFO `grab` / `grabbing` cursor styles on the target element, restoring prior styles when disabled or destroyed.
