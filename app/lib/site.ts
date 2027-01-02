/** Where the site is published; canonical URLs, the sitemap and social cards use it. */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || "https://kipit-labs.github.io").replace(/\/$/, "");

export const GITHUB = "https://github.com/kipit-labs";

export const TITLE = "kipit: one app for your friends, on your own server";
export const DESCRIPTION =
  "Chat, trips, shared money, papers, hikes, workouts and big files in one self-hosted app. Install only the parts you want. Open source, MIT.";

/** Title, description, canonical URL and social card tags for one page. */
export function seo({ title, description, path }: { title: string; description: string; path: string }) {
  const url = SITE_URL + path;
  const image = `${SITE_URL}/og.png`;
  return [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "kipit" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: "kipit, one app for your friends: a trip's page on a computer, its chat on a phone" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: image },
  ];
}
