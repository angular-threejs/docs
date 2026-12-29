import {
	ChangeDetectionStrategy,
	Component,
	computed,
	CUSTOM_ELEMENTS_SCHEMA,
	effect,
	output,
	signal,
} from '@angular/core';
import { NgtArgs } from 'angular-three';
import { cursor } from 'angular-three-soba/misc';

@Component({
	selector: 'app-scene-graph',
	template: `
		<!-- back plate claims 'grab'; omit stopPropagation so overlapping meshes share the LIFO stack -->
		<ngt-mesh (pointerover)="backHovered.set(true)" (pointerout)="backHovered.set(false)">
			<ngt-box-geometry *args="[3.4, 2.2, 0.12]" />
			<ngt-mesh-standard-material
				[color]="backHovered() ? '#2563eb' : '#1e293b'"
				[roughness]="0.35"
				[metalness]="0.25"
			/>
		</ngt-mesh>

		<!-- front badge overlaps the back plate and claims 'crosshair' -->
		<ngt-mesh [position.z]="0.25" (pointerover)="frontHovered.set(true)" (pointerout)="frontHovered.set(false)">
			<ngt-box-geometry *args="[1.5, 1.0, 0.16]" />
			<ngt-mesh-standard-material
				[color]="frontHovered() ? '#f97316' : '#0f766e'"
				[roughness]="0.3"
				[metalness]="0.3"
			/>
		</ngt-mesh>
	`,
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgtArgs],
})
export class SceneGraph {
	stackChange = output<string>();

	protected backHovered = signal(false);
	protected frontHovered = signal(false);

	private stackLabel = computed(() => {
		const claims: string[] = [];
		if (this.backHovered()) claims.push('grab');
		if (this.frontHovered()) claims.push('crosshair');
		return claims.length ? claims.join(' -> ') : 'default';
	});

	constructor() {
		cursor(this.backHovered, { pointer: 'grab' });
		cursor(this.frontHovered, { pointer: 'crosshair' });

		effect(() => {
			this.stackChange.emit(this.stackLabel());
		});
	}
}
