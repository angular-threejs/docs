---
inputs:
    - name: target
      type: 'ElementRef<THREE.Object3D | undefined> | THREE.Object3D | null | undefined'
      description: >-
          Explicit target object to follow. When omitted, NgtsTrail follows the first projected child THREE.Object3D.
      required: false
options:
    extends:
        - name: THREE.Group
          link: 'https://threejs.org/docs/index.html#api/en/objects/Group'
    properties:
        - name: width
          type: number
          description: >-
              Width of the trail ribbon (or base scale factor in instanced mode). Default: 0.2
        - name: length
          type: number
          description: >-
              Trail length multiplier controlling approximately length * 10 sampled trail points. Non-positive or non-finite values hide the trail. Default: 1
        - name: decay
          type: number
          description: >-
              How quickly the trail decays toward the target. Default: 1
        - name: local
          type: boolean
          description: >-
              Whether to track the target in local space (mounted on the target's parent) instead of world space (mounted on the scene). Default: false
        - name: stride
          type: number
          description: >-
              Minimum distance the target must travel before recording a new trail point. Default: 0
        - name: interval
          type: number
          description: >-
              Number of frames to wait between updating trail points (clamped to >= 1). Default: 1
        - name: instanceCount
          type: number
          description: >-
              Number of instances rendered when using custom geometry and material in instanced mode. Default: 10
        - name: attenuation
          type: '(width: number) => number'
          description: >-
              Function to attenuate trail width along its length. Default: (width) => width
        - name: color
          type: THREE.ColorRepresentation
          description: >-
              Color of the trail ribbon (defaults to '#ffffff') or optional tint applied in instanced mode (defaults to undefined).
        - name: geometry
          type: THREE.BufferGeometry
          description: >-
              Custom geometry (must be paired with material) to switch the trail to THREE.InstancedMesh mode.
        - name: material
          type: THREE.Material
          description: >-
              Custom material (must be paired with geometry) to switch the trail to THREE.InstancedMesh mode.
---

`NgtsTrail` is a port of [Drei's Trail](https://drei.docs.pmnd.rs/staging/trail) that renders a smooth mesh-line ribbon or instanced geometry trail behind a moving 3D object.

## Usage

```angular-ts
import { NgtsTrail } from 'angular-three-soba/staging';
```

### Projected Child Target

Project a moving `THREE.Object3D` directly inside `<ngts-trail>` to follow it automatically:

```angular-html
<ngts-trail
	[options]="{
		width: 1,
		length: 6,
		decay: 1,
		color: '#38bdf8',
		attenuation: attenuation,
	}"
>
	<ngt-mesh #orb>
		<ngt-sphere-geometry *args="[0.25, 16, 16]" />
		<ngt-mesh-basic-material color="#7dd3fc" [toneMapped]="false" />
	</ngt-mesh>
</ngts-trail>
```

### Explicit `[target]` Binding

Pass a `THREE.Object3D` or `ElementRef<THREE.Object3D>` (via `viewChild`) to `[target]` when the trail is not wrapping the moving object directly. Notice `target` is a top-level input on `NgtsTrail` rather than a property inside `[options]`.

```angular-ts
import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, viewChild } from '@angular/core';
import { NgtArgs } from 'angular-three';
import { NgtsTrail } from 'angular-three-soba/staging';
import * as THREE from 'three';

@Component({
	template: `
		<ngt-mesh #orb>
			<ngt-sphere-geometry *args="[0.25, 16, 16]" />
			<ngt-mesh-standard-material color="orange" />
		</ngt-mesh>

		<ngts-trail [target]="orbRef()" [options]="{ width: 0.5, length: 6, decay: 1, color: '#f8d628' }" />
	`,
	imports: [NgtArgs, NgtsTrail],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExplicitTargetTrail {
	protected orbRef = viewChild<ElementRef<THREE.Mesh>>('orb');
}
```

### Instanced Mode (`geometry` and `material`)

Pass both `geometry` and `material` in `[options]` to switch `NgtsTrail` from a ribbon mesh line to a `THREE.InstancedMesh`:

```angular-ts
import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA, DestroyRef, inject } from '@angular/core';
import { NgtArgs } from 'angular-three';
import { NgtsTrail } from 'angular-three-soba/staging';
import * as THREE from 'three';

@Component({
	template: `
		<ngts-trail
			[options]="{
				width: 0.4,
				length: 8,
				instanceCount: 24,
				geometry: particleGeometry,
				material: particleMaterial,
			}"
		>
			<ngt-mesh #leader>
				<ngt-octahedron-geometry *args="[0.25]" />
				<ngt-mesh-standard-material color="#f472b6" />
			</ngt-mesh>
		</ngts-trail>
	`,
	imports: [NgtArgs, NgtsTrail],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InstancedTrail {
	protected particleGeometry = new THREE.SphereGeometry(0.15, 12, 12);
	protected particleMaterial = new THREE.MeshStandardMaterial({ color: '#38bdf8' });

	constructor() {
		inject(DestroyRef).onDestroy(() => {
			this.particleGeometry.dispose();
			this.particleMaterial.dispose();
		});
	}
}
```

## Notes

- When `local` is `false` (default), the trail is mounted directly on the scene to prevent double-transforms under offset ancestors. Set `local: true` to mount the trail on the target's parent instead.
- In instanced mode, user-supplied `geometry` and `material` are preserved and **never disposed** by `NgtsTrail` (only the internal `THREE.InstancedMesh` is disposed). Dispose your custom geometry and material yourself when no longer needed.
- `NgtsTrail` exposes readonly `trail` and `resolvedTarget` signals for imperative inspection.
