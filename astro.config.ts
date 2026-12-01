import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// BASE_PATH: '/daci-i-dalla' for GitHub Pages (default), '/' or empty for Docker/standalone
const rawBase = (process.env.BASE_PATH ?? '/daci-i-dalla').trim();
const base = rawBase === '' || rawBase === '/' ? undefined : rawBase.startsWith('/') ? rawBase : `/${rawBase}`;

const site = (process.env.SITE_URL ?? 'https://jorbencas.github.io').replace(/\/$/, '');

export default defineConfig({
  site,
  ...(base ? { base } : {}),
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
