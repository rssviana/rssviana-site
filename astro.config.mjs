// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { satteri } from '@astrojs/markdown-satteri';
import initialPlugin from './src/lib/markdown/initial-plugin.mjs';

export default defineConfig({
  // TODO: trocar pelo domínio definitivo — usado no RSS e nas URLs canônicas.
  site: 'https://rssviana.github.io',
  markdown: {
    // Capitular: envolve a 1ª letra do artigo em <span class="initial">.
    processor: satteri({ hastPlugins: [() => initialPlugin()] }),
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
