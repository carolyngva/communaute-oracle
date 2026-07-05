import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import rehypeYoutube from './src/plugins/rehype-youtube.mjs';

export default defineConfig({
  site: 'https://lacommunautedeloracle.com',
  integrations: [tailwind()],
  markdown: {
    rehypePlugins: [rehypeYoutube],
  },
  redirects: {
    '/lecouplesacre': '/',
    '/formation-cree-ton-oracle': '/categorie/creation/',
    '/cree-ton-oracle-geneve-2023-2024': '/cree-ton-oracle-geneve/',
    '/cree-ton-oracle-geneve-2024-2025': '/cree-ton-oracle-geneve/',
  },
});
