/**
 * The K of the logo is ten dots, each its own colour. Slots 0-4 are its spine
 * (top to bottom), slots 5-9 its arms (top to bottom). Each project takes one
 * slot and uses that colour in its logo; a new project takes a free one.
 */
const SPINE = ["#ff4fa3", "#8b5cf6", "#3dd6b0", "#f5c518", "#ff6b4a"];
const ARMS = ["#38bdf8", "#a3e635", "#ff9f1c", "#4f6bff", "#e5e5ea"];
/** Column (0-3) of each row's arm dot. */
const ARM_COL = [3, 2, 1, 2, 3];

export const colorOf = (slot: number) => (slot < 5 ? SPINE[slot] : ARMS[slot - 5]);
export const rowOf = (slot: number) => slot % 5;

/** The slot drawn at a cell of the 5×4 grid, or -1 for an empty cell. */
export const slotAt = (row: number, col: number) => (col === 0 ? row : col === ARM_COL[row] ? 5 + row : -1);

/** The 20 cells of the grid, row by row. */
export const CELLS = Array.from({ length: 20 }, (_, i) => slotAt(Math.floor(i / 4), i % 4));

export type Project = {
  id: string;
  name: string;
  slot: number;
  /** The GitHub repository's description. */
  description: string;
  /** Its website's headline, said again on this page next to the website's picture (public/apps/<id>.webp). */
  tagline?: string;
  links: { label: string; href: string }[];
};

const website = (id: string) => ({ label: "Website", href: `https://kipit-labs.github.io/${id}/` });
const demo = (id: string) => ({ label: "Try the demo", href: `https://kipit-labs.github.io/${id}/demo/` });
const releases = (id: string) => ({ label: "Releases", href: `https://github.com/kipit-labs/${id}/releases` });
const repo = (id: string) => ({ label: "Source code", href: `https://github.com/kipit-labs/${id}` });

export const PROJECTS: Project[] = [
  {
    id: "kipitiny",
    name: "kipitiny",
    tagline: "Your server is for your apps.",
    slot: 3,
    description:
      "Self-hosted PaaS for Docker apps and databases: automatic HTTPS, verified backups, zero-downtime deploys, Cloudflare DNS and tunnels, AI agents over MCP. One Go binary with a small footprint.",
    links: [website("kipitiny"), demo("kipitiny"), repo("kipitiny"), releases("kipitiny")],
  },
  {
    id: "kipitrek",
    name: "kipitrek",
    tagline: "Every hike you've recorded, on one map.",
    slot: 4,
    description:
      "Self-hosted hiking map: import the GPX files from your watch or phone, see every hike on one map, and open one to see how the climb went. Go and PostGIS, React and MapLibre.",
    links: [website("kipitrek"), demo("kipitrek"), repo("kipitrek"), releases("kipitrek")],
  },
  {
    id: "kipitfit",
    name: "kipitfit",
    tagline: "Load it, lift it, log it.",
    slot: 2,
    description:
      "Self-hosted workout tracker in the spirit of Hevy: routines, live set logging with a rest timer, records and progress, a friends' feed. PWA, one Go binary with SQLite.",
    links: [website("kipitfit"), demo("kipitfit"), repo("kipitfit"), releases("kipitfit")],
  },
  {
    id: "kipitidy",
    name: "kipitidy",
    slot: 1,
    description:
      "The kipit-labs UI kit: compact React components on shadcn/ui, with their Tailwind v4 theme.",
    links: [{ label: "npm", href: "https://www.npmjs.com/package/@kipit-labs/kipitidy" }, repo("kipitidy"), releases("kipitidy")],
  },
  {
    id: "kipitid",
    name: "kipitid",
    tagline: "Sign in once, for all your apps.",
    slot: 0,
    description:
      "One sign-in for the apps you host: an OpenID Connect provider with passkeys, plus the profiles and friends the kipit apps share. One Go binary with SQLite.",
    links: [website("kipitid"), demo("kipitid"), repo("kipitid"), releases("kipitid")],
  },
  {
    id: "kipitchat",
    name: "kipitchat",
    tagline: "Type it, or come and say it.",
    slot: 7,
    description:
      "Self-hosted chat for communities, in the spirit of Discord: text and voice channels, mentions pushed to your phone. PWA, one Go binary with SQLite, low on RAM.",
    links: [website("kipitchat"), demo("kipitchat"), repo("kipitchat"), releases("kipitchat")],
  },
  {
    id: "kipitshare",
    name: "kipitshare",
    tagline: "Send all 14 GB of it as one link.",
    slot: 5,
    description:
      "Self-hosted sharing of big files with people who have no account: a link and a password, a few downloads before a date. Resumable uploads, one Go binary with SQLite.",
    links: [website("kipitshare"), demo("kipitshare"), repo("kipitshare"), releases("kipitshare")],
  },
  {
    id: "kipitspend",
    name: "kipitspend",
    tagline: "Where the money went, and who owes whom.",
    slot: 6,
    description:
      "Self-hosted money tracker: expenses and income, monthly budgets, bank CSV import, and spaces shared with friends that work out who owes whom. PWA, one Go binary with SQLite.",
    links: [website("kipitspend"), demo("kipitspend"), repo("kipitspend"), releases("kipitspend")],
  },
  {
    id: "kipitdocs",
    name: "kipitdocs",
    tagline: "One word is enough to find it.",
    slot: 8,
    description:
      "Self-hosted documents in the spirit of Paperless: scans and photos read on your server, found by any word in them, with automatic tags. PWA, one Go binary with SQLite.",
    links: [website("kipitdocs"), demo("kipitdocs"), repo("kipitdocs"), releases("kipitdocs")],
  },
  {
    id: "kipitogether",
    name: "kipitogether",
    tagline: "Keep the trip together.",
    slot: 9,
    description:
      "Self-hosted trip planner for friends: polls to find the dates, a day-by-day plan, ideas to vote on, to-dos, and what is next once you are there. PWA, one Go binary with SQLite.",
    links: [website("kipitogether"), demo("kipitogether"), repo("kipitogether"), releases("kipitogether")],
  },
];

// A project added with a taken or missing slot fails the build instead of hiding another one.
const slots = PROJECTS.map((p) => p.slot);
if (new Set(slots).size !== slots.length || slots.some((s) => !Number.isInteger(s) || s < 0 || s > 9)) {
  throw new Error(`projects.ts: each project needs its own slot from 0 to 9, got ${slots.join(", ")}`);
}

export const bySlot = new Map(PROJECTS.map((p) => [p.slot, p]));
