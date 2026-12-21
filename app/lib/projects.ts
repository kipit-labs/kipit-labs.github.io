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
  status?: string;
  links: { label: string; href: string }[];
};

const website = (id: string) => ({ label: "Website", href: `https://kipit-labs.github.io/${id}/` });
const releases = (id: string) => ({ label: "Releases", href: `https://github.com/kipit-labs/${id}/releases` });
const repo = (id: string) => ({ label: "Source", href: `https://github.com/kipit-labs/${id}` });

export const PROJECTS: Project[] = [
  {
    id: "kipitiny",
    name: "kipitiny",
    slot: 3,
    description:
      "Lightweight self-hosted PaaS: deploy Docker apps and Databases with automatic HTTPS, verified backups, zero-downtime deploys and Cloudflare DNS/tunnels. A single Go binary with a small memory footprint.",
    links: [
      { label: "Website", href: "https://kipitiny.mathieuhoyer.fr" },
      { label: "Live demo", href: "https://kipitiny.mathieuhoyer.fr/demo" },
      repo("kipitiny"),
    ],
  },
  {
    id: "kipitrek",
    name: "kipitrek",
    slot: 4,
    description:
      "Self-hosted GPX viewer: import your GPX files and see all your hikes on one map. Go + PostGIS backend, React + MapLibre frontend.",
    links: [{ label: "Website", href: "https://kipitrek.mathieuhoyer.fr" }, repo("kipitrek")],
  },
  {
    id: "kipitfit",
    name: "kipitfit",
    slot: 2,
    description:
      "Self-hosted workout tracker: routines, live set logging with rest timer, records and progress, friends' feed. Go + SQLite backend, React PWA frontend.",
    status: "In the works",
    links: [website("kipitfit"), repo("kipitfit"), releases("kipitfit")],
  },
  {
    id: "kipitidy",
    name: "kipitidy",
    slot: 1,
    description: "kipit-labs UI kit: compact shadcn-based React components and their Tailwind v4 theme.",
    links: [{ label: "npm", href: "https://www.npmjs.com/package/@kipit-labs/kipitidy" }, repo("kipitidy")],
  },
  {
    id: "kipitid",
    name: "kipitid",
    slot: 0,
    description:
      "One account for every kipit-labs app deployed together: OpenID Connect provider plus shared profiles and friends. Go + SQLite.",
    status: "In the works",
    links: [website("kipitid"), repo("kipitid"), releases("kipitid")],
  },
  {
    id: "kipitchat",
    name: "kipitchat",
    slot: 7,
    description: "Low-RAM chat for communities: text channels and voice, as a PWA",
    status: "In the works",
    links: [website("kipitchat"), repo("kipitchat"), releases("kipitchat")],
  },
  {
    id: "kipitshare",
    name: "kipitshare",
    slot: 5,
    description: "Share big files with people who have no account: a link, a password, a few downloads",
    status: "In the works",
    links: [website("kipitshare"), repo("kipitshare"), releases("kipitshare")],
  },
  {
    id: "kipitspend",
    name: "kipitspend",
    slot: 6,
    description: "Track what goes out and what comes in, alone or in spaces shared with friends",
    status: "In the works",
    links: [website("kipitspend"), repo("kipitspend"), releases("kipitspend")],
  },
];

// A project added with a taken or missing slot fails the build instead of hiding another one.
const slots = PROJECTS.map((p) => p.slot);
if (new Set(slots).size !== slots.length || slots.some((s) => !Number.isInteger(s) || s < 0 || s > 9)) {
  throw new Error(`projects.ts: each project needs its own slot from 0 to 9, got ${slots.join(", ")}`);
}

export const bySlot = new Map(PROJECTS.map((p) => [p.slot, p]));
