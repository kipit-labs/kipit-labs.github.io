import { Check, Trophy } from "lucide-react";
import type { CSSProperties } from "react";
import { t } from "./words";


import { barG, clock, formatRecord, kg, lastTime, plates, pushDay, setRecords, topSet } from "./data";

/** Nth step of an animation, for its delay. */
const step = (n: number) => ({ "--n": n }) as CSSProperties;

// Drawn size of each plate, by weight in grams: width along the bar, height.
const sizes: Record<number, [w: number, h: number]> = { 25000: [104, 600], 15000: [80, 470], 1250: [34, 210] };
const fills = ["#3dd6b0", "#2bb594", "#8ee9d2"];
const midY = 320;
const collarX = 640;

/** The left edge of the ith plate, counted from the collar outwards. */
const plateX = (i: number) => collarX - plates.slice(0, i + 1).reduce((n, g) => n + sizes[g][0] + 6, 0);
const drawn = plates.map((g, i) => ({ g, i, x: plateX(i), w: sizes[g][0], h: sizes[g][1] }));

/** One end of the bar, loaded for the top set. */
export function Barbell() {
  const list = plates.map((g) => kg(g)).join(" + ");
  return (
    <svg viewBox="0 0 1000 640" className="block h-auto w-full" role="img" aria-label={t("hero.barAlt", { weight: kg(topSet.weightG), bar: kg(barG), plates: list })}>
      <rect x={collarX} y={midY - 13} width={400} height={26} fill="#8d7a95" />
      <rect x={150} y={midY - 23} width={collarX - 150} height={46} rx={8} fill="#b9a9bf" />
      <rect x={collarX - 2} y={midY - 52} width={34} height={104} rx={8} fill="#b9a9bf" />
      {drawn.map((p) => (
        <g key={p.i} className="plate" style={step(p.i)}>
          <rect x={p.x} y={midY - p.h / 2} width={p.w} height={p.h} rx={p.w > 40 ? 20 : 10} fill={fills[p.i]} />
          <text
            transform={`translate(${p.x + p.w / 2} ${midY}) rotate(-90)`}
            textAnchor="middle"
            dominantBaseline="central"
            className="font-display"
            fontWeight={800}
            fontSize={p.w > 90 ? 76 : p.w > 40 ? 56 : 24}
            fill="#2a1a2e"
          >
            {kg(p.g)}
          </text>
        </g>
      ))}
      {/* The clip that holds them. */}
      <rect x={plateX(plates.length - 1) - 26} y={midY - 40} width={22} height={80} rx={7} fill="#f2ecf4" />
    </svg>
  );
}

const restLeftS = 112;

/** The live workout's first working set, just ticked. */
export function LiveSet() {
  const [exercise] = pushDay;
  return (
    <div role="img" aria-label={t("hero.setAlt")} className="overflow-hidden rounded-2xl bg-card text-ink shadow-[0_24px_60px_-20px_rgb(0_0_0/0.7)] ring-1 ring-black/10 dark:ring-white/10">
      <div className="p-4 sm:p-5">
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-semibold">{t(`exercises.${exercise.name}`)}</p>
          <p className="shrink-0 text-xs text-ink-soft">{t("app.live.restAfter", { time: clock(exercise.restS) })}</p>
        </div>
        <div className="mt-3 grid grid-cols-[2.5rem_1fr_4.5rem_3.5rem_2.25rem] items-center gap-x-2 gap-y-1.5 text-center tabular-nums">
          {[t("app.sets.set"), t("app.live.previous"), "kg", t("app.sets.reps"), ""].map((h, i) => (
            <span key={i} className="text-[0.6875rem] font-medium text-ink-soft uppercase">
              {h}
            </span>
          ))}
          <span className="font-semibold">1</span>
          <span className="text-sm text-ink-soft">
            {kg(lastTime.weightG)} × {lastTime.reps}
          </span>
          <span className="rounded-lg border border-line py-1.5 font-semibold">{kg(topSet.weightG)}</span>
          <span className="rounded-lg border border-line py-1.5 font-semibold">{topSet.reps}</span>
          <span className="relative grid size-9 place-items-center rounded-lg border border-line">
            <span className="ticked absolute -inset-px grid place-items-center rounded-lg bg-teal text-teal-ink">
              <Check className="size-5" strokeWidth={3} />
            </span>
          </span>
        </div>
        <div className="mt-3 flex flex-wrap justify-end gap-1.5">
          {setRecords.map((r, i) => (
            <span key={r.kind} className="broken inline-flex" style={step(i)}>
              <span className="inline-flex items-center gap-1 rounded-full bg-record px-2 py-0.5 text-xs font-medium whitespace-nowrap text-record-foreground">
                <Trophy className="size-3" />
                {t("app.records.pr")} {t(`app.records.short.${r.kind}`)} {formatRecord(r.kind, r.value)}
              </span>
            </span>
          ))}
        </div>
      </div>
      <div className="ticked relative flex items-center justify-between gap-3 border-t border-line px-4 py-3 text-sm sm:px-5">
        <span className="absolute inset-x-0 -top-px h-1 bg-line">
          <span className="resting block h-full bg-teal" style={{ width: `${(restLeftS / exercise.restS) * 100}%` }} />
        </span>
        <p className="font-medium tabular-nums">
          {t("app.live.rest")} <span className="font-display text-2xl font-bold tracking-tight">{clock(restLeftS)}</span>{" "}
          <span className="text-ink-soft">/ {clock(exercise.restS)}</span>
        </p>
        <p className="flex gap-1.5 text-xs font-medium">
          <span className="rounded-lg border border-line px-2 py-1.5">{t("app.live.plus15")}</span>
          <span className="rounded-lg bg-teal px-2.5 py-1.5 text-teal-ink">{t("app.live.skip")}</span>
        </p>
      </div>
    </div>
  );
}
