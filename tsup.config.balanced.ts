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
		},
		compress: {
			drop_console: false,
			drop_debugger: true,
			passes: 2,
			dead_code: true,
			evaluate: true,
			hoist_funs: false,
			hoist_vars: false,
			if_return: true,
			join_vars: true,
			reduce_vars: true,
			sequences: true,
			side_effects: true,
			unused: true,
		},
		format: {
			comments: false,
			ascii_only: true,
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
