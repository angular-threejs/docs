import {
	ChangeDetectionStrategy,
	Component,
	CUSTOM_ELEMENTS_SCHEMA,
	DestroyRef,
	inject,
	viewChildren,
} from '@angular/core';
import { beforeRender } from 'angular-three';
import { NgtsClone } from 'angular-three-soba/abstractions';
import * as THREE from 'three';

@Component({
	selector: 'app-scene-graph',
	template: `
		<!-- shallow clone sharing geometries and materials with the source -->
		<ngts-clone [object]="sourceGroup" [options]="{ position: [-2.4, 0, 0], deep: false, castShadow: true }" />

		<!-- materialsOnly clone with isolated per-clone color tint via inject -->
		<ngts-clone
			[object]="sourceGroup"
			[options]="{ position: [0, 0, 0], deep: 'materialsOnly', inject: tintMaterials, castShadow: true }"
		/>

		<!-- inject callback restyling child node transforms and material -->
		<ngts-clone
			[object]="sourceGroup"
			[options]="{ position: [2.4, 0, 0], deep: false, inject: restyleNodes, castShadow: true }"
		/>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtsClone],
})
export class SceneGraph {
	protected sourceGroup: THREE.Group;

	private cloneRefs = viewChildren(NgtsClone);
	private hologramMaterial: THREE.MeshStandardMaterial;

	// safely mutates cloned materials because deep is 'materialsOnly'
	protected tintMaterials = (_source: THREE.Object3D, clone: THREE.Object3D) => {
		if (clone instanceof THREE.Mesh && clone.material instanceof THREE.MeshStandardMaterial) {
			if (clone.name === 'base') clone.material.color.set('#0f766e');
			if (clone.name === 'pillar') clone.material.color.set('#14b8a6');
			if (clone.name === 'crown') clone.material.color.set('#5eead4');
		}
	};

	// restyles node transforms and swaps in a caller-owned wireframe material
	protected restyleNodes = (_source: THREE.Object3D, clone: THREE.Object3D) => {
		if (clone.name === 'crown') {
			clone.position.y = 2.05;
			clone.scale.setScalar(1.25);
			clone.rotation.z = Math.PI / 6;
		}
		if (clone instanceof THREE.Mesh) {
			clone.material = this.hologramMaterial;
		}
	};

	constructor() {
		// build procedural multi-part source hierarchy
		const baseGeo = new THREE.CylinderGeometry(0.65, 0.78, 0.3, 24);
		const pillarGeo = new THREE.BoxGeometry(0.65, 1.0, 0.65);
		const crownGeo = new THREE.OctahedronGeometry(0.42, 0);

		const baseMat = new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.45, metalness: 0.3 });
		const pillarMat = new THREE.MeshStandardMaterial({ color: '#f97316', roughness: 0.35, metalness: 0.2 });
		const crownMat = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.2, metalness: 0.6 });

		this.hologramMaterial = new THREE.MeshStandardMaterial({
			color: '#38bdf8',
			emissive: '#0284c7',
			emissiveIntensity: 0.35,
			wireframe: true,
		});

		const base = new THREE.Mesh(baseGeo, baseMat);
		base.name = 'base';
		base.position.y = 0.15;

		const pillar = new THREE.Mesh(pillarGeo, pillarMat);
		pillar.name = 'pillar';
		pillar.position.y = 0.8;

		const crown = new THREE.Mesh(crownGeo, crownMat);
		crown.name = 'crown';
		crown.position.y = 1.75;

		this.sourceGroup = new THREE.Group();
		this.sourceGroup.add(base, pillar, crown);

		inject(DestroyRef).onDestroy(() => {
			baseGeo.dispose();
			pillarGeo.dispose();
			crownGeo.dispose();
			baseMat.dispose();
			pillarMat.dispose();
			crownMat.dispose();
			this.hologramMaterial.dispose();
		});

		beforeRender(({ delta }) => {
			for (const cloneComp of this.cloneRefs()) {
				const group = cloneComp.groupRef().nativeElement;
				if (group) {
					group.rotation.y += delta * 0.45;
				}
			}
		});
	}
}
