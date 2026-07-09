// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages setup — two options:
//
// 1. Repo named  <username>.github.io  (site lives at the root URL):
//    - set `site` to 'https://<username>.github.io'
//    - leave `base` out entirely
//
// 2. Any other repo name, e.g. `portfolio` (site lives at /portfolio/):
//    - set `site` to 'https://<username>.github.io'
//    - set `base` to '/portfolio'

export default defineConfig({
  site: 'https://adam-pop.github.io',
  // base not needed — this repo is named adam-pop.github.io, root URL deploy
});
