import type { BlumeConfig } from 'blume';

/** Navigation migrated from the former Starlight topics sidebar. */
export const navigation = {
	tabs: [
		{
			label: 'Learn',
			path: '/learn',
			href: '/learn/getting-started/introduction',
		},
		{
			label: 'Core',
			path: '/reference/core',
			href: '/reference/core/introduction',
		},
		{
			label: 'Plugin',
			path: '/reference/plugin',
			href: '/reference/plugin/introduction',
		},
		{
			label: 'Soba',
			path: '/reference/soba',
			href: '/reference/soba/introduction',
		},
		{
			label: 'Postprocessing',
			path: '/reference/postprocessing',
			href: '/reference/postprocessing/introduction',
		},
		{
			label: 'Rapier',
			path: '/reference/rapier',
			href: '/reference/rapier/introduction',
		},
		{
			label: 'Ecctrl',
			path: '/reference/ecctrl',
			href: '/reference/ecctrl/introduction',
		},
		{
			label: 'Theatre',
			path: '/reference/theatre',
			href: '/reference/theatre/introduction',
		},
		{
			label: 'Tweakpane',
			path: '/reference/tweakpane',
			href: '/reference/tweakpane/introduction',
		},
	],
	sidebar: {
		display: 'group',
		items: [
			{
				label: 'Learn',
				root: '/learn',
				items: [
					{
						label: 'Getting started',
						items: [
							{
								label: 'Introduction',
								root: '/learn/getting-started/introduction',
							},
							{
								label: 'Installation',
								root: '/learn/getting-started/installation',
							},
							{
								label: 'Your First Scene',
								root: '/learn/getting-started/first-scene',
							},
						],
					},
					{
						label: 'Basics',
						items: [
							{
								label: 'App Structure',
								root: '/learn/basics/app-structure',
							},
							{
								label: 'Loading Assets',
								root: '/learn/basics/loading-assets',
							},
							{
								label: 'Handling Events',
								root: '/learn/basics/handling-events',
							},
							{
								label: 'Disposing Objects',
								root: '/learn/basics/disposing-objects',
							},
						],
					},
					{
						label: 'Advanced',
						items: [
							{
								label: 'Using Directives',
								root: '/learn/advanced/using-directives',
							},
							{
								label: 'Portals',
								root: '/learn/advanced/portals',
							},
							{
								label: 'Routed Scene',
								root: '/learn/advanced/routed-scene',
							},
							{
								label: 'Performance',
								items: [
									{
										label: 'Overview',
										root: '/learn/advanced/performance/overview',
									},
									{
										label: 'On-demand Rendering',
										root: '/learn/advanced/performance/on-demand-rendering',
									},
									{
										label: 'Reusing Resources',
										root: '/learn/advanced/performance/reusing-resources',
									},
									{
										label: 'Instancing',
										root: '/learn/advanced/performance/instancing',
									},
									{
										label: 'Level of Details',
										root: '/learn/advanced/performance/lod',
									},
									{
										label: 'Movement Regression',
										root: '/learn/advanced/performance/movement-regression',
									},
								],
							},
							{
								label: 'Custom Abstractions',
								root: '/learn/advanced/abstractions',
							},
							{
								label: 'WebGPU',
								root: '/learn/advanced/webgpu',
								badge: 'Experimental',
							},
						],
					},
				],
			},
			{
				label: 'Core',
				root: '/reference/core',
				items: [
					{
						label: 'angular-three',
						items: [
							{
								label: 'Introduction',
								root: '/reference/core/introduction',
							},
							{
								label: 'Renderer',
								root: '/reference/core/renderer',
							},
							{
								label: 'Store',
								root: '/reference/core/store',
							},
							{
								label: 'NgtArgs',
								root: '/reference/core/args',
							},
							{
								label: 'NgtParent',
								root: '/reference/core/parent',
							},
							{
								label: 'NgtPortal',
								root: '/reference/core/portal',
							},
							{
								label: 'NgtRoutedScene',
								root: '/reference/core/routed-scene',
							},
							{
								label: 'ngt-primitive',
								root: '/reference/core/primitive',
							},
							{
								label: 'ngt-value',
								root: '/reference/core/raw-value',
							},
							{
								label: 'beforeRender',
								root: '/reference/core/before-render',
							},
							{
								label: 'loaderResource',
								root: '/reference/core/loader',
							},
							{
								label: 'Object Events',
								root: '/reference/core/object-events',
							},
							{
								label: 'NgtSelection',
								root: '/reference/core/selection',
							},
							{
								label: 'is',
								root: '/reference/core/is',
							},
							{
								label: 'omit',
								root: '/reference/core/omit',
							},
							{
								label: 'pick',
								root: '/reference/core/pick',
							},
						],
					},
					{
						label: 'angular-three/dom',
						items: [
							{
								label: 'Introduction',
								root: '/reference/core/dom/introduction',
							},
							{
								label: 'provideNgtRenderer',
								root: '/reference/core/dom/provide-renderer',
							},
							{
								label: 'NgtCanvas',
								root: '/reference/core/dom/canvas',
							},
						],
					},
					{
						label: 'angular-three/testing',
						items: [
							{
								label: 'Introduction',
								root: '/reference/core/testing/introduction',
							},
							{
								label: 'NgtTestBed',
								root: '/reference/core/testing/test-bed',
							},
							{
								label: 'fireEvent',
								root: '/reference/core/testing/fire-event',
							},
							{
								label: 'advance',
								root: '/reference/core/testing/advance',
							},
							{
								label: 'toGraph',
								root: '/reference/core/testing/to-graph',
							},
						],
					},
				],
			},
			{
				label: 'Plugin',
				root: '/reference/plugin',
				items: [
					{
						label: 'angular-three-plugin',
						items: [
							{
								label: 'Introduction',
								root: '/reference/plugin/introduction',
							},
							{
								label: 'GLTF',
								root: '/reference/plugin/gltf',
							},
							{
								label: 'aux',
								root: '/reference/plugin/aux',
							},
						],
					},
				],
			},
			{
				label: 'Soba',
				root: '/reference/soba',
				items: [
					{
						label: 'angular-three-soba',
						items: [
							{
								label: 'Introduction',
								root: '/reference/soba/introduction',
							},
						],
					},
					{
						label: 'angular-three-soba/abstractions',
						items: [
							{
								label: 'Introduction',
								root: '/reference/soba/abstractions/introduction',
							},
							{
								label: 'NgtsBillboard',
								root: '/reference/soba/abstractions/billboard',
							},
							{
								label: 'NgtsRoundedBox',
								root: '/reference/soba/abstractions/rounded-box',
							},
							{
								label: 'NgtsGrid',
								root: '/reference/soba/abstractions/grid',
							},
							{
								label: 'NgtsGradientTexture',
								root: '/reference/soba/abstractions/gradient-texture',
							},
							{
								label: 'NgtsText',
								root: '/reference/soba/abstractions/text',
							},
							{
								label: 'NgtsText3D',
								root: '/reference/soba/abstractions/text-3d',
							},
							{
								label: 'NgtsLine',
								root: '/reference/soba/abstractions/line',
							},
							{
								label: 'NgtsEdges',
								root: '/reference/soba/abstractions/edges',
							},
							{
								label: 'NgtsPrismGeometry',
								root: '/reference/soba/abstractions/prism-geometry',
							},
							{
								label: 'helper',
								root: '/reference/soba/abstractions/helper',
							},
						],
					},
					{
						label: 'angular-three-soba/cameras',
						items: [
							{
								label: 'Introduction',
								root: '/reference/soba/cameras/introduction',
							},
							{
								label: 'NgtsPerspectiveCamera',
								root: '/reference/soba/cameras/perspective-camera',
							},
							{
								label: 'NgtsOrthographicCamera',
								root: '/reference/soba/cameras/orthographic-camera',
							},
							{
								label: 'NgtsCubeCamera',
								root: '/reference/soba/cameras/cube-camera',
							},
						],
					},
					{
						label: 'angular-three-soba/controls',
						items: [
							{
								label: 'Introduction',
								root: '/reference/soba/controls/introduction',
							},
							{
								label: 'NgtsCameraControls',
								root: '/reference/soba/controls/camera-controls',
							},
							{
								label: 'NgtsKeyboardControls',
								root: '/reference/soba/controls/keyboard-controls',
							},
							{
								label: 'NgtsOrbitControls',
								root: '/reference/soba/controls/orbit-controls',
							},
							{
								label: 'NgtsPointerLockControls',
								root: '/reference/soba/controls/pointer-lock-controls',
							},
							{
								label: 'NgtsScrollControls',
								root: '/reference/soba/controls/scroll-controls',
							},
							{
								label: 'NgtsTrackballControls',
								root: '/reference/soba/controls/trackball-controls',
							},
						],
					},
					{
						label: 'angular-three-soba/gizmos',
						items: [
							{
								label: 'Introduction',
								root: '/reference/soba/gizmos/introduction',
							},
							{
								label: 'NgtsGizmoHelper',
								root: '/reference/soba/gizmos/gizmo-helper',
							},
							{
								label: 'NgtsTransformControls',
								root: '/reference/soba/gizmos/transform-controls',
							},
							{
								label: 'NgtsPivotControls',
								root: '/reference/soba/gizmos/pivot-controls',
							},
						],
					},
					{
						label: 'angular-three-soba/loaders',
						items: [
							{
								label: 'Introduction',
								root: '/reference/soba/loaders/introduction',
							},
							{
								label: 'gltfResource',
								root: '/reference/soba/loaders/gltf',
							},
							{
								label: 'textureResource',
								root: '/reference/soba/loaders/texture-resource',
							},
							{
								label: 'fontResource',
								root: '/reference/soba/loaders/font-resource',
							},
							{
								label: 'fbxResource',
								root: '/reference/soba/loaders/fbx-resource',
							},
							{
								label: 'progress',
								root: '/reference/soba/loaders/progress',
							},
							{
								label: 'NgtsLoader',
								root: '/reference/soba/loaders/loader',
							},
						],
					},
					{
						label: 'angular-three-soba/materials',
						items: [
							{
								label: 'Introduction',
								root: '/reference/soba/materials/introduction',
							},
							{
								label: 'NgtsCustomShaderMaterial',
								root: '/reference/soba/materials/custom-shader-material',
							},
							{
								label: 'NgtsMeshDistortMaterial',
								root: '/reference/soba/materials/mesh-distort-material',
							},
							{
								label: 'NgtsMeshPortalMaterial',
								root: '/reference/soba/materials/mesh-portal-material',
							},
							{
								label: 'NgtsMeshReflectorMaterial',
								root: '/reference/soba/materials/mesh-reflector-material',
							},
							{
								label: 'NgtsMeshRefractionMaterial',
								root: '/reference/soba/materials/mesh-refraction-material',
							},
							{
								label: 'NgtsMeshTransmissionMaterial',
								root: '/reference/soba/materials/mesh-transmission-material',
							},
							{
								label: 'NgtsMeshWobbleMaterial',
								root: '/reference/soba/materials/mesh-wobble-material',
							},
							{
								label: 'NgtsPointMaterial',
								root: '/reference/soba/materials/point-material',
							},
						],
					},
					{
						label: 'angular-three-soba/misc',
						items: [
							{
								label: 'Introduction',
								root: '/reference/soba/misc/introduction',
							},
							{
								label: 'animations',
								root: '/reference/soba/misc/animations',
							},
							{
								label: 'fbo',
								root: '/reference/soba/misc/fbo',
							},
							{
								label: 'depthBuffer',
								root: '/reference/soba/misc/depth-buffer',
							},
							{
								label: 'NgtsSampler / surfaceSampler',
								root: '/reference/soba/misc/sampler',
							},
							{
								label: 'NgtsDecal',
								root: '/reference/soba/misc/decal',
							},
							{
								label: 'NgtsHTML',
								root: '/reference/soba/misc/html',
							},
							{
								label: 'intersect / NgtsIntersect',
								root: '/reference/soba/misc/intersect',
							},
							{
								label: 'NgtsPreload',
								root: '/reference/soba/misc/preload',
							},
							{
								label: 'NgtsSoftShadows',
								root: '/reference/soba/misc/soft-shadows',
							},
							{
								label: 'NgtsBakeShadows',
								root: '/reference/soba/misc/bake-shadows',
							},
						],
					},
					{
						label: 'angular-three-soba/performances',
						items: [
							{
								label: 'Introduction',
								root: '/reference/soba/performances/introduction',
							},
							{
								label: 'NgtsDetailed',
								root: '/reference/soba/performances/detailed',
							},
							{
								label: 'NgtsAdaptiveDpr',
								root: '/reference/soba/performances/adaptive-dpr',
							},
							{
								label: 'NgtsAdaptiveEvents',
								root: '/reference/soba/performances/adaptive-events',
							},
							{
								label: 'NgtsBVH',
								root: '/reference/soba/performances/bvh',
							},
							{
								label: 'NgtsInstances',
								root: '/reference/soba/performances/instances',
							},
							{
								label: 'NgtsSegments',
								root: '/reference/soba/performances/segments',
							},
							{
								label: 'NgtsPoints',
								root: '/reference/soba/performances/points',
							},
						],
					},
					{
						label: 'angular-three-soba/staging',
						items: [
							{
								label: 'Introduction',
								root: '/reference/soba/staging/introduction',
							},
							{
								label: 'NgtsAccumulativeShadows',
								root: '/reference/soba/staging/accumulative-shadows',
							},
							{
								label: 'NgtsRandomizedLights',
								root: '/reference/soba/staging/randomized-lights',
							},
							{
								label: 'NgtsCenter',
								root: '/reference/soba/staging/center',
							},
							{
								label: 'NgtsCloud',
								root: '/reference/soba/staging/cloud',
							},
							{
								label: 'NgtsContactShadows',
								root: '/reference/soba/staging/contact-shadows',
							},
							{
								label: 'NgtsEnvironment',
								root: '/reference/soba/staging/environment',
							},
							{
								label: 'NgtsLightformer',
								root: '/reference/soba/staging/lightformer',
							},
							{
								label: 'NgtsFloat',
								root: '/reference/soba/staging/float',
							},
							{
								label: 'matcapTextureResource',
								root: '/reference/soba/staging/matcap-texture-resource',
							},
							{
								label: 'NgtsMask',
								root: '/reference/soba/staging/mask',
							},
							{
								label: 'normalTextureResource',
								root: '/reference/soba/staging/normal-texture-resource',
							},
							{
								label: 'NgtsRenderTexture',
								root: '/reference/soba/staging/render-texture',
							},
							{
								label: 'NgtsBounds',
								root: '/reference/soba/staging/bounds',
							},
							{
								label: 'NgtsShadow',
								root: '/reference/soba/staging/shadow',
							},
							{
								label: 'NgtsSparkles',
								root: '/reference/soba/staging/sparkles',
							},
							{
								label: 'NgtsSky',
								root: '/reference/soba/staging/sky',
							},
							{
								label: 'NgtsStage',
								root: '/reference/soba/staging/stage',
							},
							{
								label: 'NgtsCaustics',
								root: '/reference/soba/staging/caustics',
							},
							{
								label: 'NgtsSpotLight',
								root: '/reference/soba/staging/spot-light',
							},
							{
								label: 'NgtsBackdrop',
								root: '/reference/soba/staging/backdrop',
							},
						],
					},
				],
			},
			{
				label: 'Postprocessing',
				root: '/reference/postprocessing',
				items: [
					{
						label: 'angular-three-postprocessing',
						items: [
							{
								label: 'Introduction',
								root: '/reference/postprocessing/introduction',
							},
							{
								label: 'NgtpASCII',
								root: '/reference/postprocessing/ascii',
							},
							{
								label: 'NgtpBloom',
								root: '/reference/postprocessing/bloom',
							},
							{
								label: 'NgtpBrightnessContrast',
								root: '/reference/postprocessing/brightness-contrast',
							},
							{
								label: 'NgtpChromaticAberration',
								root: '/reference/postprocessing/chromatic-aberration',
							},
							{
								label: 'NgtpColorAverage',
								root: '/reference/postprocessing/color-average',
							},
							{
								label: 'NgtpColorDepth',
								root: '/reference/postprocessing/color-depth',
							},
							{
								label: 'NgtpDepth',
								root: '/reference/postprocessing/depth',
							},
							{
								label: 'NgtpDepthOfField',
								root: '/reference/postprocessing/depth-of-field',
							},
							{
								label: 'NgtpDotScreen',
								root: '/reference/postprocessing/dot-screen',
							},
							{
								label: 'NgtpFXAA',
								root: '/reference/postprocessing/fxaa',
							},
							{
								label: 'NgtpGlitch',
								root: '/reference/postprocessing/glitch',
							},
							{
								label: 'NgtpGodRays',
								root: '/reference/postprocessing/god-rays',
							},
							{
								label: 'NgtpGrid',
								root: '/reference/postprocessing/grid',
							},
							{
								label: 'NgtpHueSaturation',
								root: '/reference/postprocessing/hue-saturation',
							},
							{
								label: 'NgtpLensFlare',
								root: '/reference/postprocessing/lens-flare',
							},
							{
								label: 'NgtpLUT',
								root: '/reference/postprocessing/lut',
							},
							{
								label: 'NgtpNoise',
								root: '/reference/postprocessing/noise',
							},
							{
								label: 'NgtpOutline',
								root: '/reference/postprocessing/outline',
							},
							{
								label: 'NgtpPixelation',
								root: '/reference/postprocessing/pixelation',
							},
							{
								label: 'NgtpScanline',
								root: '/reference/postprocessing/scanline',
							},
							{
								label: 'NgtpSelectiveBloom',
								root: '/reference/postprocessing/selective-bloom',
							},
							{
								label: 'NgtpSepia',
								root: '/reference/postprocessing/sepia',
							},
							{
								label: 'NgtpShockWave',
								root: '/reference/postprocessing/shock-wave',
							},
							{
								label: 'NgtpSMAA',
								root: '/reference/postprocessing/smaa',
							},
							{
								label: 'NgtpTiltShift',
								root: '/reference/postprocessing/tilt-shift',
							},
							{
								label: 'NgtpTiltShift2',
								root: '/reference/postprocessing/tilt-shift-2',
							},
							{
								label: 'NgtpToneMapping',
								root: '/reference/postprocessing/tone-mapping',
							},
							{
								label: 'NgtpVignette',
								root: '/reference/postprocessing/vignette',
							},
							{
								label: 'NgtpWater',
								root: '/reference/postprocessing/water',
							},
						],
					},
					{
						label: 'angular-three-postprocessing/n8ao',
						items: [
							{
								label: 'NgtpN8AO',
								root: '/reference/postprocessing/n8ao',
							},
						],
					},
				],
			},
			{
				label: 'Rapier',
				root: '/reference/rapier',
				items: [
					{
						label: 'angular-three-rapier',
						items: [
							{
								label: 'Introduction',
								root: '/reference/rapier/introduction',
							},
							{
								label: 'NgtrRigidBody',
								root: '/reference/rapier/rigid-body',
							},
							{
								label: 'Colliders',
								root: '/reference/rapier/colliders',
							},
							{
								label: 'Joints',
								root: '/reference/rapier/joints',
							},
							{
								label: 'NgtrInstancedRigidBodies',
								root: '/reference/rapier/instanced-bodies',
							},
							{
								label: 'Hooks',
								root: '/reference/rapier/hooks',
							},
							{
								label: 'NgtrAttractor',
								root: '/reference/rapier/attractor',
							},
						],
					},
				],
			},
			{
				label: 'Ecctrl',
				root: '/reference/ecctrl',
				items: [
					{
						label: 'angular-three-ecctrl',
						items: [
							{
								label: 'Introduction',
								root: '/reference/ecctrl/introduction',
							},
						],
					},
					{
						label: 'angular-three-ecctrl/animation',
						items: [
							{
								label: 'Animation State',
								root: '/reference/ecctrl/animation',
							},
						],
					},
					{
						label: 'angular-three-ecctrl/camera',
						items: [
							{
								label: 'Camera Follow',
								root: '/reference/ecctrl/camera',
							},
						],
					},
					{
						label: 'angular-three-ecctrl/curves',
						items: [
							{
								label: 'Curves',
								root: '/reference/ecctrl/curves',
							},
						],
					},
					{
						label: 'angular-three-ecctrl/gravity',
						items: [
							{
								label: 'Gravity Fields',
								root: '/reference/ecctrl/gravity',
							},
						],
					},
					{
						label: 'angular-three-ecctrl/input',
						items: [
							{
								label: 'Input',
								root: '/reference/ecctrl/input',
							},
						],
					},
					{
						label: 'angular-three-ecctrl/time',
						items: [
							{
								label: 'Time Control',
								root: '/reference/ecctrl/time',
							},
						],
					},
					{
						label: 'angular-three-ecctrl/vehicle',
						items: [
							{
								label: 'Vehicles',
								root: '/reference/ecctrl/vehicle',
							},
						],
					},
				],
			},
			{
				label: 'Theatre',
				root: '/reference/theatre',
				items: [
					{
						label: 'angular-three-theatre',
						items: [
							{
								label: 'Introduction',
								root: '/reference/theatre/introduction',
							},
							{
								label: 'Sheet and Sequence',
								root: '/reference/theatre/sheet',
							},
							{
								label: 'Sheet Object',
								root: '/reference/theatre/sheet-object',
							},
							{
								label: 'Studio',
								root: '/reference/theatre/studio',
							},
						],
					},
				],
			},
			{
				label: 'Tweakpane',
				root: '/reference/tweakpane',
				items: [
					{
						label: 'angular-three-tweakpane',
						items: [
							{
								label: 'Introduction',
								root: '/reference/tweakpane/introduction',
							},
							{
								label: 'Components',
								root: '/reference/tweakpane/components',
							},
						],
					},
					{
						label: 'angular-three-tweakpane/curve',
						items: [
							{
								label: 'Curve Editor',
								root: '/reference/tweakpane/curve',
							},
						],
					},
				],
			},
			{
				label: 'Examples',
				href: 'https://demo.angularthree.org',
			},
		],
	},
	featured: [
		{
			label: 'Blog',
			href: '/blog',
			icon: 'newspaper',
		},
		{
			label: 'Examples',
			href: 'https://demo.angularthree.org',
			icon: 'external-link',
		},
	],
} satisfies NonNullable<BlumeConfig['navigation']>;
