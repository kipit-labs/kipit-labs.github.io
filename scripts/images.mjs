// Renders the PNGs in public/ with headless Chrome: the social card from scripts/og.html,
// the apple-touch icon and the logo from scripts/avatar.svg. CHROME names the binary.
// Run it after changing the hero, its pictures or the logo: pnpm images
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";

const chrome = process.env.CHROME || "google-chrome";
const shot = (src, out, w, h) =>
  execFileSync(chrome, [
    "--headless",
    "--no-sandbox", // only renders this repo's own files
    "--disable-gpu",
    "--hide-scrollbars",
    "--allow-file-access-from-files",
    `--window-size=${w},${h}`,
    `--screenshot=${resolve(out)}`,
    `file://${resolve(src)}`,
  ], { stdio: "inherit" });

shot("scripts/og.html", "public/og.png", 1200, 630);
shot("scripts/avatar.svg", "public/apple-touch-icon.png", 180, 180);
shot("scripts/avatar.svg", "public/logo.png", 512, 512);
