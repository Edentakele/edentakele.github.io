import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';

// If you deploy to <username>.github.io as a USER site, keep base as '/'.
// If you deploy to <username>.github.io/<repo> as a PROJECT site, change base to '/<repo>'.
export default defineConfig({
  site: 'https://edensdigitalgarden.com',
  base: '/',
  integrations: [
    mdx(),
    sitemap(),
    tailwind({ applyBaseStyles: false }),
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-dark-dimmed',
      wrap: true,
    },
  },
});
