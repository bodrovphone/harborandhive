import { defineConfig } from 'astro/config';

// SITE_URL and BASE_PATH come from the deploy workflow.
// On bodrovphone.github.io/harborandhive the base is "/harborandhive".
// On the own domain (harborandhive.eu) the base is "/".
export default defineConfig({
  site: process.env.SITE_URL || 'https://harborandhive.eu',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
});
