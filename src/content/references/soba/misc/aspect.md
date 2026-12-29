---
arguments:
    - name: size
      type: '() => [width: number, height: number, factor?: number]'
      description: >-
          Reactive getter returning the content width, height, and optional scale factor (default 1).
      required: true
    - name: options
      type: '{ injector?: Injector }'
      description: >-
          Optional configuration object with a custom Angular Injector.
      required: false
returns:
    - type: 'Signal<[number, number, number]>'
      description: >-
          Reactive signal emitting the cover-fit [width, height, 1] scale tuple for the current viewport.
---

`aspect` is a port of [Drei's useAspect](https://drei.docs.pmnd.rs/misc/use-aspect) that computes a cover-fit `[width, height, 1]` scale tuple for a plane so content of a given aspect ratio fills the current viewport.

## Usage

```angular-ts
import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { aspect } from 'angular-three-soba/misc';

@Component({
	template: `
		<ngt-mesh [scale]="scale()">
			<ngt-plane-geometry />
			<ngt-mesh-basic-material color="#1e293b" />
		</ngt-mesh>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FullBleedPlane {
	// scale a 16:9 media plane to cover the viewport
	protected scale = aspect(() => [1920, 1080, 1]);
}
```

### Reactive Dimensions and Zoom Factor

Because `size` is a reactive getter, any signals read inside it automatically recompute the returned scale signal whenever either the content dimensions or the canvas viewport changes:

```angular-ts
import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA, signal } from '@angular/core';
import { aspect } from 'angular-three-soba/misc';

@Component({
	template: `
		<ngt-mesh [scale]="scale()">
			<ngt-plane-geometry />
			<ngt-mesh-basic-material color="#0f172a" />
		</ngt-mesh>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OversizedBackdrop {
	protected factor = signal(1.1);
	protected scale = aspect(() => [16, 9, this.factor()]);
}
```

## Notes

- Uses `Math.max(viewport.width / width, viewport.height / height) * factor` so the plane completely covers the viewport without letterboxing.
- Guards against invalid inputs: if `width`, `height`, or the viewport dimensions are non-finite or `<= 0`, or if `factor` is non-finite, `aspect` safely returns `[0, 0, 1]` (finite negative `factor` values scale by that negative factor).
- Must be called inside an Angular Three injection context (inside `<ngt-canvas>`), or passed an explicit `options.injector`.
