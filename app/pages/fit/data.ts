// The training the page draws, made up once, its records and totals as Fit works them out.
import { t } from "./words";

export type HomeSet = { type: "normal" | "warmup"; weightG: number; reps: number };
export type HomeExercise = { name: string; restS: number; reps: string; superset?: string; sets: HomeSet[] };

const sets = (type: HomeSet["type"], ...list: [kg: number, reps: number][]): HomeSet[] => list.map(([kg, reps]) => ({ type, weightG: kg * 1000, reps }));

/** The routine, as trained that day. Names are keys of exercises. */
export const pushDay: HomeExercise[] = [
  { name: "bench", restS: 120, reps: "5", sets: [...sets("warmup", [20, 10], [45, 5], [70, 3], [90, 2]), ...sets("normal", [102.5, 5], [102.5, 5], [102.5, 4])] },
  { name: "press", restS: 120, reps: "6–8", sets: sets("normal", [57.5, 6], [57.5, 6], [55, 7]) },
  { name: "lateral", restS: 90, reps: "12–15", superset: "A", sets: sets("normal", [10, 12], [10, 12], [10, 12]) },
  { name: "pushdown", restS: 90, reps: "10–12", superset: "A", sets: sets("normal", [30, 12], [30, 12], [30, 10]) },
];
export const legDay: HomeExercise[] = [
  { name: "squat", restS: 120, reps: "5", sets: sets("normal", [80, 5], [80, 5], [80, 5], [80, 5], [80, 5]) },
  { name: "deadlift", restS: 120, reps: "8", sets: sets("normal", [70, 8], [70, 8], [70, 8]) },
  { name: "curl", restS: 90, reps: "12", sets: sets("normal", [35, 12], [35, 12], [35, 10]) },
];

export const topSet = { weightG: 102500, reps: 5 };
export const lastTime = { weightG: 100000, reps: 5 };
/** What the first set of the day beats, and so the whole workout. */
export const setRecords = [
  { kind: "e1rm", value: 119583 },
  { kind: "weight", value: 102500 },
] as const;
/** The bests once it is saved. */
export const records = { weight: 102500, set_volume: 585000, reps: 6 };

/** Each Monday's best estimated one-rep max on the bench press, in grams. */
export const estimates = [105000, 108000, 107917, 110833, 114000, 111000, 113750, 117000, 116667, 119583].map((valueG, week) => ({
  date: new Date(Date.UTC(2026, 8, 7 + 7 * week)),
  valueG,
}));

export const barG = 20000;
/** The plates on each side of the bar for the top set, heaviest first. */
export const plates = [25000, 15000, 1250];

/** A workout's volume: weight × reps of every set but the warm-ups. */
export const volumeG = (w: HomeExercise[]) => w.flatMap((e) => e.sets).reduce((n, s) => n + (s.type === "warmup" ? 0 : s.weightG * s.reps), 0);
export const setCount = (w: HomeExercise[]) => w.reduce((n, e) => n + e.sets.length, 0);

/** What the set buttons show: the count among normal sets, or the warm-up's letter. */
export const setLabels = (list: HomeSet[]) => list.map((s, i) => (s.type === "warmup" ? t("app.sets.letters.warmup") : String(list.slice(0, i + 1).filter((o) => o.type === "normal").length)));

const number = new Intl.NumberFormat("en", { maximumFractionDigits: 2 });
const tenths = new Intl.NumberFormat("en", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
/** Grams, in kilograms. */
export const kg = (g: number) => number.format(g / 1000);
export const formatRecord = (kind: string, value: number) => (kind === "reps" ? String(value) : `${kind === "e1rm" ? tenths.format(value / 1000) : kg(value)} kg`);
export const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
/** No-break spaces: "1 h 04" stays on one line. */
export const hours = (s: number) => (s < 3600 ? `${s / 60}\u00a0min` : `${Math.floor(s / 3600)}\u00a0h\u00a0${String((s % 3600) / 60).padStart(2, "0")}`);
