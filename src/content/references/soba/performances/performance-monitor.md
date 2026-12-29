---
options:
    properties:
        - name: ms
          type: number
          description: >-
              Sampling interval in milliseconds used to average frame rates. Default: 250
        - name: iterations
          type: number
          description: >-
              Number of sampling buckets collected before evaluating incline or decline. Default: 10
        - name: threshold
          type: number
          description: >-
              Fraction of buckets that must cross a bound to trigger a transition. Default: 0.75
        - name: step
          type: number
          description: >-
              Increment or decrement applied to factor on each incline or decline. Default: 0.1
        - name: factor
          type: number
          description: >-
              Initial performance factor clamped to [0, 1]. Default: 0.5
        - name: flipflops
          type: number
          description: >-
              Maximum number of incline and decline direction reversals before emitting fallback and freezing. Default: Infinity
        - name: bounds
          type: '(refreshrate: number) => [lower: number, upper: number]'
          description: >-
              Returns [lower, upper] FPS thresholds for the observed refresh rate. Default: (refreshrate) => (refreshrate > 100 ? [60, 100] : [40, 60])
outputs:
    - name: incline
      type: NgtsPerformanceMonitorState
      description: >-
          Emits when sustained FPS meets or exceeds the upper bound, including when factor is already clamped at 1.
    - name: decline
      type: NgtsPerformanceMonitorState
      description: >-
          Emits when sustained FPS falls below the lower bound, including when factor is already clamped at 0.
    - name: change
      type: NgtsPerformanceMonitorState
      description: >-
          Emits whenever factor actually changes after an incline or decline.
    - name: fallback
      type: NgtsPerformanceMonitorState
      description: >-
          Emits when direction reversals reach flipflops, freezing further adjustments.
---

`NgtsPerformanceMonitor` is a port of [Drei's PerformanceMonitor](https://drei.docs.pmnd.rs/performances/performance-monitor) that monitors frame rates across rolling sampling buckets and emits `incline`, `decline`, `change`, and `fallback` events without automatically mutating renderer DPR.

## Usage

`NgtsPerformanceMonitor` is a `@Directive({ selector: 'ngts-performance-monitor' })` that hooks into the canvas render loop via `beforeRender()`. Mount `<ngts-performance-monitor>` inside `<ngt-canvas>` (`*canvasContent`) and include both `NgtsPerformanceMonitor` in `imports` and `CUSTOM_ELEMENTS_SCHEMA` in `schemas`:

```angular-ts
import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA, signal } from '@angular/core';
import { NgtsPerformanceMonitor, type NgtsPerformanceMonitorState } from 'angular-three-soba/performances';
import { AdaptiveScene } from './adaptive-scene';

@Component({
	template: `
		<ngts-performance-monitor
			[options]="{ factor: 0.8, flipflops: 3 }"
			(incline)="onIncline($event)"
			(decline)="onDecline($event)"
			(fallback)="onFallback()"
		>
			<app-adaptive-scene />
		</ngts-performance-monitor>
	`,
	imports: [NgtsPerformanceMonitor, AdaptiveScene],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SceneGraph {
	dpr = signal(1.5);

	onIncline(state: NgtsPerformanceMonitorState) {
		this.dpr.set(Math.min(2, 1 + state.factor));
	}

	onDecline(state: NgtsPerformanceMonitorState) {
		this.dpr.set(Math.max(0.75, 1 + state.factor));
	}

	onFallback() {
		this.dpr.set(1);
	}
}
```

### Descendant Subscription with `injectPerformanceMonitor`

Child components projected inside `<ngts-performance-monitor>` can read the monitor's reactive signals and subscribe to callbacks using `injectPerformanceMonitor(callbacks?, options?)`.

:::caution
Because `NgtsPerformanceMonitor` is provided by the `<ngts-performance-monitor>` element itself, `injectPerformanceMonitor()` **must be called inside a child component** projected inside `<ngts-performance-monitor>`, not in the same host component whose template declares `<ngts-performance-monitor>`. Calling it outside a monitor scope throws an error.
:::

```angular-ts
import { ChangeDetectionStrategy, Component, computed, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { NgtArgs } from 'angular-three';
import { injectPerformanceMonitor } from 'angular-three-soba/performances';

@Component({
	selector: 'app-adaptive-scene',
	template: `
		<ngt-mesh>
			<ngt-torus-knot-geometry *args="[1, 0.35, tubularSegments(), 24]" />
			<ngt-mesh-standard-material color="royalblue" />
		</ngt-mesh>
	`,
	imports: [NgtArgs],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdaptiveScene {
	protected perf = injectPerformanceMonitor({
		incline: ({ factor }) => console.log('inclined to', factor),
		decline: ({ factor }) => console.log('declined to', factor),
		fallback: () => console.log('locked at fallback quality'),
	});

	protected tubularSegments = computed(() => Math.round(48 + this.perf.factor() * 144));
}
```

## Signals & API

### `NgtsPerformanceMonitor` Readonly Signals

| Signal        | Type                                  | Description                                                                   |
| ------------- | ------------------------------------- | ----------------------------------------------------------------------------- |
| `fps`         | `Signal<number>`                      | Most recent sampling bucket frame rate                                        |
| `factor`      | `Signal<number>`                      | Current performance factor clamped to `[0, 1]`                                |
| `refreshrate` | `Signal<number>`                      | Highest observed bucket FPS used to estimate display refresh                  |
| `state`       | `Signal<NgtsPerformanceMonitorState>` | Combined snapshot of `fps`, `refreshrate`, `factor`, `frames`, and `averages` |

### `injectPerformanceMonitor`

```ts
function injectPerformanceMonitor(
	callbacks?: NgtsPerformanceMonitorCallbacks,
	options?: { injector?: Injector },
): {
	fps: Signal<number>;
	factor: Signal<number>;
	refreshrate: Signal<number>;
	state: Signal<NgtsPerformanceMonitorState>;
};
```

Registered callbacks (`incline`, `decline`, `change`, `fallback`) are automatically unregistered when the calling component's `DestroyRef` fires.

### `NgtsPerformanceMonitorState`

| Property      | Type                | Description                                     |
| ------------- | ------------------- | ----------------------------------------------- |
| `fps`         | `number`            | Most recent bucket FPS                          |
| `refreshrate` | `number`            | Peak observed FPS                               |
| `factor`      | `number`            | Current clamped performance factor (`0` to `1`) |
| `frames`      | `readonly number[]` | Individual per-frame FPS readings in the bucket |
| `averages`    | `readonly number[]` | Rolling window of bucket average FPS readings   |

## Notes

- Background-tab and suspended frame gaps (`deltaMs >= Math.max(1000, ms * 4)` or `document.hidden`) are ignored so tab switching does not trigger false declines.
- Changing `ms`, `iterations`, `threshold`, `bounds`, or `flipflops` resets the rolling sampling window and flip-flop counter.
