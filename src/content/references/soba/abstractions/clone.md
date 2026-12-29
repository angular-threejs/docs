---
inputs:
    - name: object
      type: 'THREE.Object3D | readonly THREE.Object3D[]'
      description: >-
          Source Three.js object or array of objects to clone.
      required: true
options:
    extends:
        - name: THREE.Group
          link: 'https://threejs.org/docs/index.html#api/en/objects/Group'
    properties:
        - name: deep
          type: "boolean | 'materialsOnly' | 'geometriesOnly'"
          description: >-
              Controls deep cloning of geometries and materials while keeping textures shared: false shares both, true clones both, 'materialsOnly' clones only materials, and 'geometriesOnly' clones only geometries. Default: false
        - name: castShadow
          type: boolean
          description: >-
              Overrides castShadow on cloned meshes when defined.
        - name: receiveShadow
          type: boolean
          description: >-
              Overrides receiveShadow on cloned meshes when defined.
        - name: inject
          type: 'THREE.Material | ((source: THREE.Object3D, clone: THREE.Object3D) => void)'
          description: >-
              Either a THREE.Material assigned to every cloned mesh, or a callback invoked for each (source, clone) node pair after cloning.
---

`NgtsClone` is a port of [Drei's Clone](https://drei.docs.pmnd.rs/abstractions/clone) that declaratively clones one or more `THREE.Object3D` hierarchies inside a wrapper `THREE.Group`. Under the hood it uses `SkeletonUtils.clone` from `three-stdlib` so `THREE.SkinnedMesh` skeletons and bone bindings are preserved across cloned hierarchies.

## Usage

```angular-ts
import { NgtsClone } from 'angular-three-soba/abstractions';
```

### Cloning a GLTF Scene

```angular-html
@if (gltf.value(); as model) {
	<ngts-clone [object]="model.scene" [options]="{ position: [-2, 0, 0], castShadow: true }" />
	<ngts-clone [object]="model.scene" [options]="{ position: [2, 0, 0], deep: 'materialsOnly', castShadow: true }" />
}
```

### Deep Cloning Modes

The `deep` option controls which GPU resources are cloned (deduplicated across all roots in `object`):

- `false` (default): Shallow clone. Geometries and materials are shared with the source object.
- `true`: Deep-clones both geometries and materials.
- `'materialsOnly'`: Deep-clones only materials while sharing geometries with the source — ideal when you want per-clone colors or opacity without duplicating vertex buffers.
- `'geometriesOnly'`: Deep-clones only geometries while sharing materials with the source.

Even when materials are deep-cloned (`true` or `'materialsOnly'`), **textures remain shared** with the source materials so GPU texture memory is not duplicated.

### Customizing Clones with `inject`

Pass a `THREE.Material` to replace the material on every cloned mesh, or pass a `(source, clone) => void` callback to customize individual nodes after cloning:

```angular-ts
protected recolorClone = (_source: THREE.Object3D, clone: THREE.Object3D) => {
    if (clone instanceof THREE.Mesh && clone.material instanceof THREE.MeshStandardMaterial) {
        clone.material.color.set('#38bdf8');
    }
};
```

```angular-html
<ngts-clone [object]="sourceGroup" [options]="{ deep: 'materialsOnly', inject: recolorClone }" />
```

:::caution

When `deep` is `false` or `'geometriesOnly'`, materials are shared with the source object. Mutating a material inside an `inject` callback without cloning materials (`deep: true` or `deep: 'materialsOnly'`) will also mutate the source object's material.

:::

### Pointer Events

`NgtsClone` composes [`NgtObjectEvents`](/reference/core/object-events/) as a host directive, forwarding pointer and wheel events (`click`, `pointerover`, `pointerout`, etc.) from its wrapper group.

## Public Signals

| Signal     | Type                                | Description                                                    |
| ---------- | ----------------------------------- | -------------------------------------------------------------- |
| `groupRef` | `Signal<ElementRef<THREE.Group>>`   | Reference to the wrapper `THREE.Group` containing the clones.  |
| `clones`   | `Signal<readonly THREE.Object3D[]>` | Current cloned root objects rendered inside the wrapper group. |

## Disposal

`NgtsClone` tracks all internally owned cloned geometries, cloned materials, rebound skeletons, and instanced mesh buffers, and automatically disposes them whenever inputs rebuild or the component is destroyed. Caller-owned source objects, shared textures, and materials passed via `inject` are never disposed by `NgtsClone`.
