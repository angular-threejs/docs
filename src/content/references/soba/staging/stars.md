---
options:
    extends:
        - name: THREE.Points
          link: 'https://threejs.org/docs/index.html#api/en/objects/Points'
    properties:
        - name: radius
          type: number
          description: >-
              Radius of the inner sphere where stars begin to spawn. Default: 100
        - name: depth
          type: number
          description: >-
              Depth of the spherical shell area in which stars are distributed. Default: 50
        - name: count
          type: number
          description: >-
              Number of stars to render. Default: 5000
        - name: factor
          type: number
          description: >-
              Size factor multiplier for star points. Default: 4
        - name: saturation
          type: number
          description: >-
              Color saturation of the stars (0 for white, up to 1 for colorful). Default: 0
        - name: fade
          type: boolean
          description: >-
              Whether to apply a soft circular fade to each star. Default: false
        - name: speed
          type: number
          description: >-
              Pulsing animation speed multiplier. Default: 1
---

`NgtsStars` is a port of [Drei's Stars](https://drei.docs.pmnd.rs/staging/stars) that renders a shader-based pulsing starfield distributed across a spherical shell in 3D space.

## Usage

```angular-ts
import { NgtsStars } from 'angular-three-soba/staging';
```

### Basic Starfield

```angular-html
<ngts-stars />
```

### Faded Colorful Starfield

```angular-html
<ngts-stars
	[options]="{
		radius: 100,
		depth: 50,
		count: 5000,
		factor: 4,
		saturation: 0.5,
		fade: true,
		speed: 1.5,
	}"
/>
```

### Updating Animation Speed Reactively

```angular-ts
import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA, signal } from '@angular/core';
import { NgtsStars } from 'angular-three-soba/staging';

@Component({
	template: `
		<ngts-stars
			[options]="{
				radius: 80,
				depth: 40,
				count: 3000,
				fade: fade(),
				speed: speed(),
			}"
		/>
	`,
	imports: [NgtsStars],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Scene {
	fade = signal(true);
	speed = signal(1.5);
}
```

## Notes

- Structural options (`radius`, `depth`, `count`, `factor`, and `saturation`) recreate the underlying `Stars` geometry and automatically dispose the previous geometry and shader material.
- Updating `fade` or `speed` mutates the existing `Stars` instance in place without re-randomizing star positions or recreating GPU buffers.
- The underlying `Stars` instance is exposed as the readonly `stars` signal on `NgtsStars`.
