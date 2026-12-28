---
inputs:
    - name: textureImageURL
      type: string
      description: >-
          URL of the sprite sheet image texture.
      required: true
outputs:
    - name: start
      type: NgtsSpriteAnimatorEvent
      description: >-
          Emitted once per successful initialization when the sprite sheet finishes loading. Playing or resuming without reinitialization does not emit another start event.
    - name: end
      type: NgtsSpriteAnimatorEvent
      description: >-
          Emitted when a non-looping sprite animation reaches its final frame.
    - name: loopEnd
      type: NgtsSpriteAnimatorEvent
      description: >-
          Emitted at the end of each completed loop iteration.
    - name: frame
      type: NgtsSpriteAnimatorEvent
      description: >-
          Emitted on every active render update while playing, including updates below the configured fps interval where the displayed frame index did not advance.
    - name: loadError
      type: unknown
      description: >-
          Emitted if loading or initializing the sprite sheet fails, or if an update throws.
options:
    extends:
        - name: THREE.Group
          link: 'https://threejs.org/docs/index.html#api/en/objects/Group'
    properties:
        - name: fps
          type: number
          description: >-
              Playback frame rate in frames per second. Default: 30
        - name: loop
          type: boolean
          description: >-
              Whether the animation loops continuously. Default: true
        - name: autoPlay
          type: boolean
          description: >-
              Whether playback starts automatically once initialized. Default: true
        - name: asSprite
          type: boolean
          description: >-
              Render as a camera-facing THREE.Sprite (true) or a double-sided plane THREE.Mesh (false). Default: true
        - name: flipX
          type: boolean
          description: >-
              Mirror the sprite horizontally along the X axis. Default: false
        - name: alphaTest
          type: number
          description: >-
              Alpha discard threshold (0 to 1) for cutout transparency. Default: 0
        - name: textureDataURL
          type: string
          description: >-
              Optional URL to a JSON sprite atlas defining frame regions and named animations.
        - name: frameName
          type: string
          description: >-
              Active named animation clip from the JSON atlas.
        - name: startFrame
          type: number
          description: >-
              Starting frame index for playback.
        - name: endFrame
          type: number
          description: >-
              Ending frame index for playback.
        - name: numberOfFrames
          type: number
          description: >-
              Number of frames in a horizontal sprite strip when textureDataURL is omitted. Defaults to 1 when neither textureDataURL nor numberOfFrames is set.
        - name: animationNames
          type: 'string[]'
          description: >-
              List of valid named animation clips available in the JSON atlas.
        - name: play
          type: boolean
          description: >-
              Reactive playback control (true plays or restarts if ended; transitioning from true to false pauses).
        - name: pause
          type: boolean
          description: >-
              Reactive pause control (true pauses; transitioning from true to false resumes playback when the animator is ready and active).
---

`NgtsSpriteAnimator` is a port of [Drei's SpriteAnimator](https://drei.docs.pmnd.rs/abstractions/sprite-animator) that animates 2D sprite sheets either as a camera-facing `THREE.Sprite` (`asSprite: true`) or as a double-sided `THREE.Mesh` plane (`asSprite: false`). It supports both uniform horizontal image strips (`numberOfFrames`) and JSON sprite atlases (`textureDataURL`).

Requires `@pmndrs/vanilla` to be installed.

## Usage

```angular-ts
import { NgtsSpriteAnimator, type NgtsSpriteAnimatorEvent } from 'angular-three-soba/abstractions';
```

### Horizontal Sprite Strip

```angular-html
<ngts-sprite-animator
	textureImageURL="/assets/sprites/explosion.png"
	[options]="{
		numberOfFrames: 8,
		fps: 16,
		loop: true,
		alphaTest: 0.01,
	}"
	(loopEnd)="onLoop($event)"
/>
```

### JSON Atlas with Named Animations

```angular-html
<ngts-sprite-animator
	textureImageURL="/assets/sprites/character.png"
	[options]="{
		textureDataURL: '/assets/sprites/character.json',
		animationNames: ['idle', 'run', 'jump'],
		frameName: activeClip(),
		fps: 24,
		asSprite: false,
		flipX: facingLeft(),
	}"
	(frame)="onFrame($event)"
/>
```

### Imperative Playback Control

Query `NgtsSpriteAnimator` with `viewChild` to call its playback methods directly, or inspect the underlying `SpriteAnimatorType` via the readonly `animator` signal (imported as a type-only import from `angular-three-soba/vanilla-exports`):

```angular-ts
import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA, viewChild } from '@angular/core';
import { NgtsSpriteAnimator, type NgtsSpriteAnimatorEvent } from 'angular-three-soba/abstractions';
import type { SpriteAnimatorType } from 'angular-three-soba/vanilla-exports';

@Component({
	template: `
		<ngts-sprite-animator
			textureImageURL="/assets/sprites/character.png"
			[options]="{
				textureDataURL: '/assets/sprites/character.json',
				animationNames: ['idle', 'attack'],
				frameName: 'idle',
				autoPlay: false,
				loop: false,
			}"
			(end)="onEnd($event)"
			(loadError)="onError($event)"
		/>
	`,
	imports: [NgtsSpriteAnimator],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CharacterSprite {
	private sprite = viewChild(NgtsSpriteAnimator);

	triggerAttack() {
		this.sprite()?.setFrameName('attack');
		this.sprite()?.play();
	}

	stop() {
		this.sprite()?.pause();
	}

	reset() {
		this.sprite()?.restart();
	}

	getVanillaAnimator(): SpriteAnimatorType | null | undefined {
		return this.sprite()?.animator();
	}

	onEnd(event: NgtsSpriteAnimatorEvent) {
		console.log('ended on frame', event.currentFrame, event.currentFrameName);
	}

	onError(error: unknown) {
		console.error('failed to load sprite sheet', error);
	}
}
```

## Methods

| Method               | Signature                | Description                                                                                         |
| -------------------- | ------------------------ | --------------------------------------------------------------------------------------------------- |
| `play()`             | `() => void`             | Starts or resumes playback. If a non-looping animation has already ended, restarts and plays it.    |
| `pause()`            | `() => void`             | Pauses playback at the current frame.                                                               |
| `restart()`          | `() => void`             | Re-initializes the sprite animator from the beginning.                                              |
| `setFrameName(name)` | `(name: string) => void` | Switches the active animation clip when `name` is valid (and within `animationNames`, if provided). |

## Event Payload (`NgtsSpriteAnimatorEvent`)

The `start`, `end`, `loopEnd`, and `frame` outputs emit an `NgtsSpriteAnimatorEvent`:

```ts
export interface NgtsSpriteAnimatorEvent {
	currentFrameName: string | undefined;
	currentFrame: number;
}
```

## Caveats

:::caution
In JSON atlas mode (`textureDataURL` set), `@pmndrs/vanilla`'s internal `TextureLoader.load` call omits an error callback upstream. As a result, a missing or unreachable image texture in JSON mode remains pending without rejecting `init()` and will **not** emit `loadError`. In horizontal strip mode (without `textureDataURL`), texture load failures reject normally and emit `loadError`.
:::
