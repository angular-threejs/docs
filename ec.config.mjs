import { defineEcConfig } from '@astrojs/starlight/expressive-code';
import { pluginLineNumbers } from '@expressive-code/plugin-line-numbers';

export default defineEcConfig({
	themes: ['github-dark-default', 'github-light-default'],
	useStarlightUiThemeColors: true,
	tabWidth: 4,
	plugins: [pluginLineNumbers()],
	styleOverrides: {
		borderRadius: '0.625rem',
		codeFontFamily: 'var(--font-mono)',
		uiFontFamily: 'var(--font-sans)',
	},
});
