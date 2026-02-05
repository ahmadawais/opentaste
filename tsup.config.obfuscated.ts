import {defineConfig} from 'tsup';

export default defineConfig({
	entry: ['src/index.ts'],
	format: ['esm'],
	dts: false,
	clean: true,
	minify: 'terser',
	terserOptions: {
		mangle: {
			toplevel: false,
			properties: false,
			keep_classnames: true,
			keep_fnames: true,
		},
		compress: {
			drop_console: false,
			drop_debugger: true,
			passes: 2,
			keep_classnames: true,
			keep_fnames: true,
		},
		format: {
			comments: false,
		},
	},
	shims: true,
	banner: {
		js: '#!/usr/bin/env node',
	},
	splitting: false,
	sourcemap: false,
	keepNames: true,
	treeshake: true,
	bundle: true,
	platform: 'node',
	target: 'node18',
	outDir: 'dist',
	outExtension: () => ({js: '.mjs'}),
});
