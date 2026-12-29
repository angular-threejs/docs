---
inputs:
    - name: renderPriority
      type: number
      description: >-
          Render priority for this HUD layer (clamped to >= 1). Use 1 for the primary HUD layer and 2 or higher for additional stacked layers. Default: 1
      required: false
---

`NgtsHUD` is a port of [Drei's Hud](https://drei.docs.pmnd.rs/portals/hud) that renders projected 3D content in a dedicated virtual scene overlaid on top of the main scene.

## Usage

`NgtsHUD` is exported as a directive tuple `[NgtsHUDImpl, NgtsHUDContent]`. Import `NgtsHUD` into your component's `imports` array to use both `<ngts-hud>` and `ng-template[hudContent]`.

```angular-ts
import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { NgtArgs } from 'angular-three';
import { NgtsOrthographicCamera } from 'angular-three-soba/cameras';
import { NgtsHUD } from 'angular-three-soba/staging';

@Component({
	template: `
		<!-- main scene content -->
		<ngt-mesh>
			<ngt-torus-knot-geometry />
			<ngt-mesh-standard-material color="royalblue" />
		</ngt-mesh>

		<!-- hud overlay layer -->
		<ngts-hud [renderPriority]="1">
			<ng-template hudContent>
				<ngts-orthographic-camera [options]="{ makeDefault: true, position: [0, 0, 100] }" />
				<ngt-ambient-light [intensity]="Math.PI / 2" />
				<ngt-mesh [position]="[120, 120, 0]">
					<ngt-box-geometry *args="[48, 48, 48]" />
					<ngt-mesh-normal-material />
				</ngt-mesh>
			</ng-template>
		</ngts-hud>
	`,
	imports: [NgtArgs, NgtsHUD, NgtsOrthographicCamera],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Scene {
	protected readonly Math = Math;
}
```

### Template Context

`ng-template[hudContent]` exposes `{ container: THREE.Scene; injector: Injector }`. There is **no `$implicit` context variable**, so bind `let-container="container"` and/or `let-injector="injector"` explicitly when accessing them:

```angular-html
<ngts-hud>
	<ng-template hudContent let-container="container" let-injector="injector">
		<ngts-orthographic-camera [options]="{ makeDefault: true, position: [0, 0, 10] }" />
		<ngt-mesh>
			<ngt-box-geometry />
			<ngt-mesh-basic-material color="orange" />
		</ngt-mesh>
	</ng-template>
</ngts-hud>
```

### Stacked HUD Layers

Use `renderPriority="1"` (the default) for the primary HUD layer, which clears and renders the main scene before clearing the depth buffer and rendering the HUD scene. For additional HUD layers stacked above the first, increment `renderPriority` (`2`, `3`, etc.) so the main scene is only rendered once per frame:

```angular-html
<ngts-hud [renderPriority]="1">
	<ng-template hudContent>
		<!-- primary hud layer -->
	</ng-template>
</ngts-hud>

<ngts-hud [renderPriority]="2">
	<ng-template hudContent>
		<!-- stacked overlay rendered after layer 1 -->
	</ng-template>
</ngts-hud>
```

## Notes

- Internally, `NgtsHUDImpl` creates a dedicated `virtualScene` (`THREE.Scene`) and mounts `<ngt-portal [container]="virtualScene" [autoRender]="renderPriority()" [state]="{ events: { priority: renderPriority() + 1 } }">`.
- Pointer events inside the HUD layer automatically receive priority `renderPriority + 1`, so HUD objects take precedence over the main scene without overriding parent `events.enabled` state (preserving utilities like `NgtsAdaptiveEvents`).
- `virtualScene` is exposed as a readonly property on `NgtsHUDImpl` and is automatically disposed when the component is destroyed.
