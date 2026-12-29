---
arguments:
    - name: hovered
      type: '() => boolean'
      description: >-
          Reactive predicate indicating whether this consumer is currently hovered.
      required: true
    - name: options
      type: NgtsCursorOptions
      description: >-
          Optional configuration for pointer style, fallback cursor, target container, and injector.
      required: false
returns:
    - type: void
      description: >-
          Registers a reactive effect that manages LIFO cursor ownership and cleans up on destroy.
---

`cursor` is a port of [Drei's useCursor](https://drei.docs.pmnd.rs/misc/use-cursor) that reactively applies a CSS cursor to the canvas or a custom container element while hovered, maintaining a LIFO ownership stack when multiple interactive elements overlap.

## Usage

```angular-ts
import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA, signal } from '@angular/core';
import { cursor } from 'angular-three-soba/misc';

@Component({
	template: `
		<ngt-mesh (pointerover)="hovered.set(true)" (pointerout)="hovered.set(false)">
			<ngt-box-geometry />
			<ngt-mesh-standard-material [color]="hovered() ? 'hotpink' : 'royalblue'" />
		</ngt-mesh>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InteractiveBox {
	protected hovered = signal(false);

	constructor() {
		cursor(this.hovered);
	}
}
```

### Reactive `pointer` and `container` Getters

Both `pointer` and `container` accept reactive getter functions in addition to static values, allowing cursor styles to transition dynamically (for example, between `'grab'` and `'grabbing'`):

```angular-ts
import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA, DestroyRef, inject, signal } from '@angular/core';
import { type NgtThreeEvent } from 'angular-three';
import { cursor } from 'angular-three-soba/misc';

@Component({
	template: `
		<ngt-mesh
			(pointerover)="hovered.set(true)"
			(pointerout)="hovered.set(false)"
			(pointerdown)="onPointerDown($event)"
		>
			<ngt-box-geometry />
			<ngt-mesh-standard-material />
		</ngt-mesh>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DraggableBox {
	protected hovered = signal(false);
	protected dragging = signal(false);

	private activePointerId: number | null = null;
	private dragCleanup?: () => void;

	constructor() {
		cursor(() => this.hovered() || this.dragging(), {
			pointer: () => (this.dragging() ? 'grabbing' : 'grab'),
		});

		inject(DestroyRef).onDestroy(() => this.endDrag());
	}

	protected onPointerDown(event: NgtThreeEvent<PointerEvent>) {
		this.endDrag();
		const target = event.target as HTMLElement | null;
		const pointerId = event.pointerId;
		this.activePointerId = pointerId;
		this.dragging.set(true);

		target?.setPointerCapture?.(pointerId);

		const controller = new AbortController();
		const onEnd = (nativeEvent: PointerEvent) => {
			if (nativeEvent.pointerId !== this.activePointerId) return;
			this.endDrag();
		};

		const listenTarget = target ?? window;
		listenTarget.addEventListener('pointerup', onEnd as EventListener, { signal: controller.signal });
		listenTarget.addEventListener('pointercancel', onEnd as EventListener, { signal: controller.signal });
		target?.addEventListener('lostpointercapture', onEnd as EventListener, { signal: controller.signal });

		this.dragCleanup = () => {
			controller.abort();
			if (target?.hasPointerCapture?.(pointerId)) {
				target.releasePointerCapture(pointerId);
			}
		};
	}

	private endDrag() {
		this.dragCleanup?.();
		this.dragCleanup = undefined;
		this.activePointerId = null;
		this.dragging.set(false);
	}
}
```

## `NgtsCursorOptions`

| Property    | Type                                                      | Default     | Description                                                                                                       |
| ----------- | --------------------------------------------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------- |
| `pointer`   | `string \| (() => string)`                                | `'pointer'` | CSS cursor value while hovered; accepts a static string or reactive getter                                        |
| `auto`      | `string`                                                  | —           | Explicit fallback cursor applied when the final hover claim releases; restores original inline style when omitted |
| `container` | `HTMLElement \| (() => HTMLElement \| null \| undefined)` | —           | Target element to style; falls back to connected event target, renderer canvas, or `document.body`                |
| `injector`  | `Injector`                                                | —           | Custom Angular injector when called outside an injection context                                                  |

## LIFO Stack & Cleanup

- Each target element tracks active cursor claims in a **last-in, first-out (LIFO)** stack. When two interactive meshes overlap (for instance, a `'crosshair'` badge over a `'grab'` background plate without stopping propagation), hovering the inner mesh pushes `'crosshair'` onto the stack and leaving it cleanly restores `'grab'`.
- Updating a reactive `pointer` getter modifies the consumer's entry in place without reordering the stack.
- When the last claim on an element is released, `cursor` applies `options.auto` if provided or restores the element's original inline `cursor` value and priority.
- Active claims are automatically released via `DestroyRef` when the owning component or directive is destroyed.
