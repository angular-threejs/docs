// Compatibility data is vendored so documentation builds are deterministic.

export interface CombinedEntry {
	angularThree: string;
	three: string;
	angular: string;
	ngxtension: string;
}

export interface PackageEntry {
	version: string;
	peerDependencies: Record<string, string>;
}

export interface PackageInfo {
	displayName: string;
	entries: PackageEntry[];
}

export interface CompatMatrix {
	updatedAt: string;
	combined: CombinedEntry[];
	packages: Record<string, PackageInfo>;
}

import matrix from './compat-matrix.json';

export async function getCompatMatrix(): Promise<CompatMatrix> {
	return matrix as CompatMatrix;
}

export async function getPackagePeerDeps(packageName: string): Promise<PackageEntry[]> {
	const matrix = await getCompatMatrix();
	return matrix.packages[packageName]?.entries || [];
}

export async function getCombinedMatrix(): Promise<CombinedEntry[]> {
	const matrix = await getCompatMatrix();
	return matrix.combined;
}
