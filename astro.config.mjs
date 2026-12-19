// @ts-check

import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mdx from '@astrojs/mdx';
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import { SITE_ORIGIN } from './src/lib/urls.ts';
import { externalLinks } from './src/lib/external-links.ts';
import compatibility from './src/data/legacy-site.json' with { type: 'json' };

/** @type {URL | undefined} */
let outDir;
// The sitemap filter runs after pages are written, so it can skip any page that opts out of indexing.
const isNoindexPage = (/** @type {string} */ url) => {
	if (!outDir) return false;
	const file = path.join(fileURLToPath(outDir), decodeURIComponent(new URL(url).pathname), 'index.html');
	return existsSync(file) && /<meta name="robots" content="[^"]*\bnoindex\b/.test(readFileSync(file, 'utf8'));
};

// https://astro.build/config
export default defineConfig({
	site: SITE_ORIGIN,
	output: 'static',
	trailingSlash: 'always',
	build: { format: 'directory' },
	server: { host: true, port: 4321 },
	markdown: {
		processor: satteri({ hastPlugins: [externalLinks] }),
	},
	security: {
		allowedDomains: [{ protocol: 'https', hostname: 'giscus.app' }],
	},
	vite: {
		server: {
			cors: { origin: 'https://giscus.app' },
		},
	},
	redirects: compatibility.redirects,
	integrations: [mdx(), {
		name: 'sitemap-output-directory',
		hooks: { 'astro:config:done': ({ config }) => { outDir = config.outDir; } },
	}, sitemap({
		filter: (url) => !Object.hasOwn(compatibility.redirects, new URL(url).pathname)
			&& !['/404.html', '/feed/index.html', '/feed/'].includes(new URL(url).pathname)
			&& !isNoindexPage(url),
	})],
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Atkinson',
			cssVariable: '--font-atkinson',
			fallbacks: ['sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/atkinson-regular.woff'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/atkinson-bold.woff'],
						weight: 700,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
});