// @ts-check
import { defineConfig } from 'astro/config';

// Static build for InfinityFree (Apache, no Node.js at runtime). See docs/03_design.md, DD-01.
export default defineConfig({
  site: 'https://24b031905.freedev.app',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Keep CSS in external files so the Content-Security-Policy does not need inline styles from Astro.
    inlineStylesheets: 'never',
  },
  devToolbar: { enabled: false },
});
