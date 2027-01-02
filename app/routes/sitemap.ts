import { MENU, pageOf } from "~/lib/apps";
import { SITE_URL } from "~/lib/site";

export const loader = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["/", ...MENU.map(pageOf)]
      .map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>\n`)
      .join("")}</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
