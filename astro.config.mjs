import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import { visualizer } from 'rollup-plugin-visualizer';
import path from 'path';
import { fileURLToPath } from 'url';

import preact from '@astrojs/preact';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// https://astro.build/config
export default defineConfig({
  adapter: vercel(),
  site: import.meta.env.PUBLIC_SITE_URL || 'https://yourdomain.com',
  integrations: [tailwind({
    applyBaseStyles: false, // We're using Webflow framework CSS
  }), sitemap({
    filter: (page) => !page.includes('/legal/'), // Exclude legal pages from sitemap priority
    changefreq: 'weekly',
    priority: 0.7,
    lastmod: new Date(),
  }), preact()],
  // Enable prefetching for faster navigation
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover', // Prefetch on hover for balance of performance and bandwidth
  },
  // SVG optimization is handled automatically by Astro
  // No experimental flags needed for current version
  build: {
    // Optimize build output
    inlineStylesheets: 'auto', // Inline small CSS automatically
    assets: '_assets', // Custom assets directory
  },
  compressHTML: true, // Minify HTML output
  // Image optimization is handled by Astro automatically via sharp
  image: {
    // Optimize images automatically
    domains: [],
    remotePatterns: [],
  },
  vite: {
    server: {
      watch: {
        // Prevent watch loops and fd exhaustion from generated artifacts on Windows.
        ignored: ['**/.vercel/**', '**/dist/**', '**/.astro/**'],
      },
    },
    resolve: {
      alias: [
        { find: '@', replacement: path.resolve(__dirname, './src') },
        { find: '@components', replacement: path.resolve(__dirname, './src/components') },
        { find: '@layouts', replacement: path.resolve(__dirname, './src/layouts') },
        { find: '@utils', replacement: path.resolve(__dirname, './src/utils') },
        { find: '@data', replacement: path.resolve(__dirname, './src/data') },
        { find: '@types', replacement: path.resolve(__dirname, './src/types') },
        { find: '@styles', replacement: path.resolve(__dirname, './src/styles') },
        { find: '@config', replacement: path.resolve(__dirname, './src/config') },
        { find: '@constants', replacement: path.resolve(__dirname, './src/constants') },
        { find: '@templates', replacement: path.resolve(__dirname, './src/templates') },
        { find: '@scripts', replacement: path.resolve(__dirname, './src/scripts') },
      ],
      extensions: ['.ts', '.tsx', '.js', '.jsx', '.mjs', '.astro'],
    },
    build: {
      // Optimize production builds
      cssMinify: true,
      minify: 'esbuild', // esbuild is faster and default for Astro
      rollupOptions: {
        plugins: [
          visualizer({
            filename: 'dist/stats.html',
            open: false,
            gzipSize: true,
            brotliSize: true,
            template: 'treemap', // sunburst, treemap, network
          }),
        ],
      },
    },
  },
});