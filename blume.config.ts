import analogjsangular from '@analogjs/astro-angular';
import type { AstroIntegration } from 'astro';
import { defineConfig } from 'blume';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { navigation } from './navigation';

/**
 * Adds the source text exports used by the live Angular demos. This is the
 * same Vite transform the Starlight site used, now exposed through Blume's
 * supported Astro integration hook.
 */
function angularThreeDocsIntegration(): AstroIntegration {
	const sources = new Map<string, string>();

	const includeContentPlugin = {
		name: 'angular-three-include-content',
		enforce: 'pre' as const,
		transform(_: string, id: string) {
			if (!id.includes('?includeContent') || id.includes('astro-entry')) return;

			const [filePath] = id.split('?');
			const fileContent = readFileSync(filePath, 'utf-8');
			sources.set(filePath, fileContent.replace(/\t/g, '    '));

			const sceneGraphImport = fileContent.match(/import.*from\s+['"]\.\/scene-graph['"]/);
			if (sceneGraphImport) {
				const sceneGraphPath = `${dirname(filePath)}/scene-graph.ts`;
				try {
					sources.set(
						`${filePath}:scene-graph`,
						readFileSync(sceneGraphPath, 'utf-8').replace(/\t/g, '    '),
					);
				} catch (error) {
					console.warn(`Could not read scene graph for ${filePath}: ${String(error)}`);
				}
			}
		},
	};

	const appendContentPlugin = {
		name: 'angular-three-append-content',
		enforce: 'post' as const,
		transform(code: string, id: string) {
			if (!id.includes('?includeContent') || id.includes('astro-entry')) return;

			const [filePath] = id.split('?');
			return {
				code: `${code}\nexport const content = ${JSON.stringify(sources.get(filePath))};\nexport const sceneGraphContent = ${JSON.stringify(sources.get(`${filePath}:scene-graph`))};`,
			};
		},
	};

	return {
		name: 'angular-three-docs',
		hooks: {
			'astro:config:setup': ({ updateConfig }) => {
				updateConfig({
					vite: {
						assetsInclude: ['**/*.gltf', '**/*.glb', '**/*.png', '**/*.CUBE'],
						plugins: [includeContentPlugin, appendContentPlugin],
						ssr: {
							noExternal: [
								'angular-three-soba/**',
								'angular-three-cannon',
								'angular-three-cannon/**',
								'angular-three-rapier',
								'angular-three-rapier/**',
								'angular-three-postprocessing',
								'angular-three-postprocessing/**',
								'angular-three-tweakpane',
								'angular-three-theatre',
								'@pmndrs/vanilla',
								'@pmndrs/cannon-worker-api',
								'three-custom-shader-material',
								'postprocessing',
								'stats-gl',
							],
						},
					},
				});
			},
		},
	};
}

export default defineConfig({
	title: 'Angular Three',
	description: 'Declarative 3D experiences with Angular',
	logo: {
		image: {
			light: '/angular-three.svg',
			dark: '/angular-three-dark.svg',
			alt: 'Angular Three',
		},
		text: 'Angular Three',
	},
	banner: {
		content: '🎉 Angular Three v4 is here!',
		link: { text: 'Read the announcement', href: '/blog/v4' },
		dismissible: true,
		id: 'angular-three-v4',
	},
	content: {
		root: 'src/content/docs',
	},
	github: {
		owner: 'angular-threejs',
		repo: 'docs',
	},
	navigation,
	theme: {
		accent: { light: '#9717e7', dark: '#ff31d9' },
		fonts: {
			body: 'inter',
			display: 'inter',
			mono: { name: 'DM Mono', weights: [300, 400, 500], fallback: 'mono' },
		},
	},
	toc: { minHeadingLevel: 2, maxHeadingLevel: 4 },
	markdown: {
		code: { wrap: false },
	},
	deployment: {
		output: 'static',
		site: 'https://angularthree.org',
	},
	integrations: [
		angularThreeDocsIntegration(),
		analogjsangular({
			vite: {
				workspaceRoot: dirname(fileURLToPath(import.meta.url)),
				tsconfig: resolve(dirname(fileURLToPath(import.meta.url)), 'tsconfig.app.json'),
				transformFilter: (_code, id) =>
					id.includes('components/scenes') ||
					id.includes('components/soba') ||
					id.includes('components/postprocessing'),
			},
		}),
	],
});
