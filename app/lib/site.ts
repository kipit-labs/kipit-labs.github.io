/** Where the site is published; canonical URLs, the sitemap and social cards use it. */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || "https://kipit-labs.github.io").replace(/\/$/, "");

export const GITHUB = "https://github.com/kipit-labs";

/** The GitHub organization's description, word for word. */
export const DESCRIPTION = "Keep it simple: self-made tools I use every day, shared in case you need them too.";

/** Title, description, canonical URL and social card tags for one page. */
export function seo({ title, description, path }: { title: string; description: string; path: string }) {
  const url = SITE_URL + path;
  const image = `${SITE_URL}/og.png`;
  return [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "kipit labs" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: "The kipit labs K, drawn in ten coloured dots, next to its projects" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: image },
  ];
}
