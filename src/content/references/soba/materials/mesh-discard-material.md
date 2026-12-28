---
inputs:
    - name: attach
      type: NgtAttachable
      description: >-
          Property path used to attach the material to its parent mesh. Default: 'material'
      required: false
options:
    extends:
        - name: THREE.ShaderMaterial
          link: 'https://threejs.org/docs/index.html#api/en/materials/ShaderMaterial'
---

`NgtsMeshDiscardMaterial` is a port of [Drei's MeshDiscardMaterial](https://drei.docs.pmnd.rs/shaders/mesh-discard-material) that discards every fragment in its fragment shader so the mesh renders completely invisible.

Because all fragments are discarded, meshes using `NgtsMeshDiscardMaterial` write neither color, depth, nor stencil buffers while remaining active in the scene graph for pointer raycasting, invisible hitboxes, or shadow-casting setups.

## Usage

```angular-ts
import { NgtsMeshDiscardMaterial } from 'angular-three-soba/materials';
```

### Invisible Raycast Hitbox

Wrap a small visible mesh inside a larger invisible sphere or box so users get a generous hover/click target without drawing extra geometry:

```angular-html
<!-- Invisible larger hitbox mesh -->
<ngt-mesh (pointerover)="hovered.set(true)" (pointerout)="hovered.set(false)" (click)="onSelect()">
	<ngt-sphere-geometry *args="[1.5, 24, 24]" />
	<ngts-mesh-discard-material />
</ngt-mesh>

<!-- Smaller visible mesh reacting to hitbox events -->
<ngt-mesh [scale]="hovered() ? 1.25 : 1">
	<ngt-icosahedron-geometry *args="[0.7, 1]" />
	<ngt-mesh-standard-material [color]="hovered() ? '#38bdf8' : '#f472b6'" />
</ngt-mesh>
```

### With ShaderMaterial Options

```angular-html
<ngt-mesh>
	<ngt-plane-geometry />
	<ngts-mesh-discard-material [options]="{ side: DoubleSide }" />
</ngt-mesh>
```

### Direct Custom Element Usage

If you prefer registering the underlying material class directly with `extend(...)`, `MeshDiscardMaterial` and its element type `NgtMeshDiscardMaterial` are exported from `angular-three-soba/vanilla-exports` (which also augments `HTMLElementTagNameMap` with `'ngt-mesh-discard-material'`):

```angular-ts
import { extend } from 'angular-three';
import { MeshDiscardMaterial, type NgtMeshDiscardMaterial } from 'angular-three-soba/vanilla-exports';

extend({ MeshDiscardMaterial });
```

```angular-html
<ngt-mesh (click)="onHit()">
	<ngt-box-geometry />
	<ngt-mesh-discard-material />
</ngt-mesh>
```

## Notes

- The underlying `MeshDiscardMaterial` instance is exposed as the readonly `material` property on `NgtsMeshDiscardMaterial` and is automatically disposed on destroy.
- Unlike setting `[visible]="false"` on a mesh (which Angular Three's pointer event system skips when filtering interactive objects, even though Three.js's raw `THREE.Raycaster` still intersects invisible meshes), `NgtsMeshDiscardMaterial` keeps the mesh invisible on screen while preserving full Angular Three pointer event intersection.
