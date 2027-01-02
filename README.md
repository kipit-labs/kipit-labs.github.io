<p align="center"><img src="public/favicon.svg" alt="" width="96"></p>

<h1 align="center">kipit</h1>

<p align="center">
  <b>The website of kipit, one app for your friends.</b><br>
  <a href="https://kipit-labs.github.io">kipit-labs.github.io</a>
</p>

React Router with every page prerendered to static HTML, published to GitHub Pages by `.github/workflows/pages.yml` on each push to `main`.

```sh
pnpm install
pnpm dev      # http://localhost:5173
pnpm build    # static site in build/client
```

## What is where

- The words, the apps and what they do together: `app/lib/apps.ts`. The demo isn't spoken of until `DEMO` has its address.
- Each app's page: `app/pages/<app>/`, its words in `words.json` and its colours in `page.css`. What they share is in `app/pages/shared.tsx`, what each does with the others in `app/pages/together.ts`.
- The addresses the apps' own websites had lead to their pages: `scripts/moved.mjs`. It takes effect once Pages is off in the app's repository.
- The pictures: `public/kipit/{light,dark}-<name>.webp`, real screens of kipit with made-up people, at 1280×800 (1.5×) and 390×800 (2×, the phone).
- `public/og.png` and `public/og/<app>.png`, the social cards, are the top of each page: run `pnpm images` with the built site served (set `CHROME` to a Chrome or Chromium binary) after changing it.

The logo's K is ten dots, each its own colour, and each project takes one: `app/lib/colours.ts`.

## SEO

Title, description, canonical URL, Open Graph and Twitter cards come from `seo()` in `app/lib/site.ts`; the home page adds JSON-LD. `/sitemap.xml` and `/robots.txt` are prerendered too. Set `VITE_SITE_URL` to build for another domain.
