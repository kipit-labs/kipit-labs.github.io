import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("spend", "pages/spend/Page.tsx"),
  route("docs", "pages/docs/Page.tsx"),
  route("chat", "pages/chat/Page.tsx"),
  route("trip", "pages/trip/Page.tsx"),
  route("trek", "pages/trek/Page.tsx"),
  route("fit", "pages/fit/Page.tsx"),
  route("share", "pages/share/Page.tsx"),
  route("sitemap.xml", "routes/sitemap.ts"),
  route("robots.txt", "routes/robots.ts"),
] satisfies RouteConfig;
