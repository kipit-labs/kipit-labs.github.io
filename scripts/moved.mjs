// The addresses the apps had when each had a website of its own, sent to their pages here, and their demos to kipit's.
// GitHub serves them from here only once the Pages of those repositories are off.
import { mkdirSync, writeFileSync } from "node:fs";

const SITE = "https://kipit-labs.github.io";
const moved = { kipitspend: "spend", kipitdocs: "docs", kipitchat: "chat", kipitrip: "trip", kipitogether: "trip", kipitrek: "trek", kipitfit: "fit", kipitshare: "share" };

for (const [old, name] of Object.entries(moved)) {
  for (const [dir, to] of [["", `/${name}/`], ["fr/", `/${name}/`], ["demo/", `/kipitworld/demo/${name}`]]) {
    const at = `build/client/${old}/${dir}`;
    mkdirSync(at, { recursive: true });
    writeFileSync(`${at}index.html`, `<!doctype html><html lang="en"><meta charset="utf-8"><title>Moved</title><link rel="canonical" href="${SITE}${to}"><meta http-equiv="refresh" content="0; url=${to}"><p>This page is now at <a href="${to}">${SITE}${to}</a>.</p></html>\n`);
  }
}
