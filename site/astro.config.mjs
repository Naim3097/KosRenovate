// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import rehypeExternalLinks from 'rehype-external-links';

export default defineConfig({
  site: 'https://www.kosrenovasi.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // External links in markdown bodies = nofollow noopener.
  // Keeps the one follow link to BINA+ scoped to <BinaQuoteCallout/>.
  markdown: {
    rehypePlugins: [
      [rehypeExternalLinks, { rel: ['nofollow', 'noopener'], target: '_blank' }],
    ],
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/draft'),
      changefreq: 'weekly',
      priority: 0.7,
      i18n: {
        defaultLocale: 'ms',
        locales: { ms: 'ms-MY', en: 'en-MY' },
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
});
