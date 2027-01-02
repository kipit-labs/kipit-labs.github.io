import type { Config } from "@react-router/dev/config";

// Every page is prerendered to static HTML; GitHub Pages serves build/client.
export default {
  ssr: false,
  prerender: ["/", "/spend", "/docs", "/chat", "/trip", "/trek", "/fit", "/share", "/sitemap.xml", "/robots.txt"],
} satisfies Config;
