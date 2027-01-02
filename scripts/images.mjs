// Renders the PNGs in public/ with headless Chrome: the social card from scripts/og.html,
// the apple-touch icon and the logo from scripts/avatar.svg, and each app's card, the top of its page, from the site
// built and served at SITE. CHROME names the binary.
// Run it after changing a hero, its pictures or the logo: pnpm build && pnpm vite preview, then pnpm images
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";

const chrome = process.env.CHROME || "google-chrome";
const site = process.env.SITE || "http://localhost:4173";
const shot = (src, out, w, h) =>
  execFileSync(chrome, [
    "--headless",
    "--no-sandbox", // only renders this repo's own files
    "--disable-gpu",
    "--hide-scrollbars",
    "--allow-file-access-from-files",
    `--window-size=${w},${h}`,
    `--screenshot=${resolve(out)}`,
    // Time for what moves on a page to have arrived.
    "--virtual-time-budget=8000",
    src.startsWith("http") ? src : `file://${resolve(src)}`,
  ], { stdio: "inherit" });

shot("scripts/og.html", "public/og.png", 1200, 630);
shot("scripts/avatar.svg", "public/apple-touch-icon.png", 180, 180);
shot("scripts/avatar.svg", "public/logo.png", 512, 512);
for (const name of ["spend", "docs", "chat", "trip", "trek", "fit", "share"]) shot(`${site}/${name}/`, `public/og/${name}.png`, 1200, 630);
