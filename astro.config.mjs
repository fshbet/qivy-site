// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://qivy.in',
  trailingSlash: 'always',

  integrations: [
    sitemap({
      // Drafts and future-dated articles are excluded from the build, so they
      // never reach the sitemap. 404 is not a real page, and search is
      // noindex because it has no content of its own.
      filter: (page) => !['/404/', '/search/'].includes(new URL(page).pathname),
    }),
  ],

  markdown: {
    // Leave quotes and hyphens as written. The default turned "--flag" into a
    // long dash wherever a command was not in a code block, which broke it.
    smartypants: false,
    shikiConfig: {
      theme: 'github-dark-default',
      wrap: false,
    },
  },

  build: {
    // One directory per route, so URLs end in a trailing slash and GitHub
    // Pages serves them without a redirect.
    format: 'directory',
  },
});
