<p align="center"><img src="public/favicon.svg" alt="" width="96"></p>

<h1 align="center">kipit labs</h1>

<p align="center">
  <b>The kipit labs homepage.</b><br>
  <a href="https://kipit-labs.github.io">kipit-labs.github.io</a>
</p>

React Router with every page prerendered to static HTML, published to GitHub Pages by `.github/workflows/pages.yml` on each push to `main`.

```sh
pnpm install
pnpm dev      # http://localhost:5173
pnpm build    # static site in build/client
```

## Adding a project

The logo's K is ten dots, each its own colour. A project takes one free dot and uses its colour in its own logo.

1. Add the project to `PROJECTS` in `app/lib/projects.ts` with a free `slot` (0–9). Its description is the GitHub repository's description. The build fails if two projects share a slot.
2. Add its logo to `LOGOS` in `app/components/logos.tsx`; until then it shows a plain tile with its dot.
3. With a website: set its `tagline` (the website's headline), save the website's `og.png` as `public/apps/<id>.webp`; the home page gives it a band, in the order of `PROJECTS`.
4. Add it to the list in `scripts/og.html` and run `pnpm images` (set `CHROME` to a Chrome or Chromium binary) to redraw `public/og.png`.

## SEO

Title, description, canonical URL, Open Graph and Twitter cards come from `seo()` in `app/lib/site.ts`; the home page adds JSON-LD (the organization and each project). `/sitemap.xml` and `/robots.txt` are prerendered too. Set `VITE_SITE_URL` to build for another domain.
