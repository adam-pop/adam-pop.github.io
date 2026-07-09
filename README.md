# Portfolio — Astro + GitHub Pages

Personal portfolio for Adam Bin Rasouli. Story-first, single scrolling homepage
plus individual project detail pages, built with Astro.

## Run locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs to dist/
```

## Still pending

- **Portrait** — `.story-portrait` in the Story section is still a placeholder
  box, no image wired in yet.
- **Project photos** — every `.project-thumb` / `.thread-thumb` across the
  homepage and `/projects/*` pages is a placeholder box. Real images should
  live in `public/img_folder/...` (not the project root) so Astro can serve
  them, then swap the placeholder `<div>` for an `<img>`.
- **Data Visualization project** — `src/data/projects.ts` has a bracketed
  placeholder entry (`data-visualization`) waiting on real content.

Live at **https://adam-pop.github.io** — deployed automatically on every push
to `main` via `.github/workflows/deploy.yml`.

## Structure

```
src/
  pages/index.astro           # homepage — hero, story, experience, projects, skills, off hours, contact
  pages/projects/[slug].astro # one shared template, statically generated per project (src/data/projects.ts)
  data/projects.ts            # all project content lives here — homepage and detail pages both read from it
  layouts/Base.astro          # head, nav (scroll-spy + résumé download w/ confirm modal), footer, reveal/drift scripts
  components/
    MathField.astro           # hero background — drifting math/logic/music notation (no libraries)
    AgentGraph.astro          # small always-on node-graph accent (three.js)
    PointCloud.astro          # unused, kept on disk in case the point-cloud hero comes back (three.js)
    TechDrop.astro            # unused, kept on disk — physics-based tech-stack icon bin (currently disabled in index.astro)
  styles/global.css           # design tokens + all styling
.github/workflows/deploy.yml  # Pages deployment
```

## Design notes

- Palette: "Mustard & Stone" — warm paper background, warm-charcoal ink,
  mustard/stone/clay accents. Deliberately restrained everywhere except the
  hero, which is the one place motion/color gets to be bold.
- Type: Bricolage Grotesque (display), Instrument Sans (body), IBM Plex Mono
  (labels, data, code-like accents).
- Experience section is a real page-turning book (the `page-flip` library),
  not a static card — click or drag a page corner.
- Motion: math/logic notation drifting in the hero, a photo marquee, scroll
  reveals, a nav-underline scroll-spy. All of it respects
  `prefers-reduced-motion`.
- `flaky-force/` and `img_folder/` at the project root are not part of the
  site — the former is gitignored, the latter needs its contents moved into
  `public/img_folder/` before anything in it will actually be served.
