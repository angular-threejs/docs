import { devDependencies } from '../../package.json';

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

let cachedMatrix: CompatMatrix | null = null;

export async function getCompatMatrix(): Promise<CompatMatrix> {
	if (cachedMatrix) {
		return cachedMatrix;
	}

	try {
		// Read the matrix for the pinned release; the plugin tarball does not contain this file.
		const release = devDependencies['angular-three-plugin'];
		const response = await fetch(
			`https://raw.githubusercontent.com/angular-threejs/angular-three/v${release}/tools/compat-matrix.config.json`,
		);
		if (!response.ok) {
			throw new Error(`Failed to fetch compat matrix: ${response.statusText}`);
		}

		cachedMatrix = await response.json();
		return cachedMatrix!;
	} catch (error) {
		console.error('Error fetching compat matrix:', error);
		return {
			updatedAt: new Date().toISOString(),
			combined: [],
			packages: {},
		};
	}
}

export async function getPackagePeerDeps(packageName: string): Promise<PackageEntry[]> {
	const matrix = await getCompatMatrix();
	return matrix.packages[packageName]?.entries || [];
}

export async function getCombinedMatrix(): Promise<CombinedEntry[]> {
	const matrix = await getCompatMatrix();
	return matrix.combined;
}
