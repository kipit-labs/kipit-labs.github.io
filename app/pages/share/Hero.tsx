import { ArrowDownToLine, FileVideo, Link2, LockKeyhole } from "lucide-react";

import { Actions, Top } from "../shared";
import { date, film, link, password, pieces, size } from "./example";
import { buttons, edge } from "./parts";
import { t } from "./words";

export function Hero() {
  return (
    <div className="overflow-hidden bg-band text-band-ink [--focus:var(--band-ink)]">
      <Top id="kipitshare" className={`${edge} py-4`} {...buttons} />
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-8 md:pt-14 md:pb-20">
        <div className="grid gap-x-8 gap-y-6 lg:grid-cols-12 lg:items-end">
          <h1 className="font-display text-[clamp(2.9rem,7.4vw,6.5rem)] leading-[0.93] font-bold tracking-[-0.04em] text-balance lg:col-span-8">
            {t("hero.title")}
          </h1>
          <div className="lg:col-span-4 lg:pb-2">
            <p className="max-w-[36rem] text-lg leading-relaxed text-pretty">{t("hero.text")}</p>
            <Actions id="kipitshare" {...buttons} />
          </div>
        </div>
        <figure role="img" aria-label={t("hero.alt")} className="mt-12 grid items-center md:mt-16 lg:grid-cols-[minmax(0,1fr)_27rem]">
          <Upload />
          <Ticket />
        </figure>
      </section>
    </div>
  );
}

// The file as its pieces, in columns of ROWS, then a line from each row to the link's one.
const CELL = 20;
const ROWS = 10;
const full = Math.floor(pieces / ROWS);
const columns = Math.ceil(pieces / ROWS);
const W = columns * CELL;
const H = ROWS * CELL;
// Cut inside the gaps: on their edge, the next piece shows as a hairline.
const slab = `M0 0H${W - 2}V${(pieces - full * ROWS) * CELL - 2}H${full * CELL - 2}V${H - 2}H0z`;

/** Beside the link on desktops the lines run right, above it on phones they run down. */
function Upload() {
  const right = Array.from({ length: ROWS }, (_, i) => {
    const y = (i + 0.5) * CELL - 2;
    return `M${i < pieces - full * ROWS ? W : W - CELL} ${y}C${W + 70} ${y} ${W + 50} ${H / 2} ${W + 130} ${H / 2}`;
  }).join("");
  const down = Array.from({ length: columns }, (_, i) => {
    const x = (i + 0.5) * CELL - 2;
    return `M${x} ${i < full ? H : CELL}V${H}C${x} ${H + 50} ${W / 2} ${H + 30} ${W / 2} ${H + 90}`;
  }).join("");
  return (
    <div>
      <p className="mb-3 flex flex-wrap items-baseline gap-x-4 font-mono text-sm">
        <span className="font-semibold">{film.name}</span>
        <span>{t("hero.pieces", { size: size(film.size), count: pieces })}</span>
      </p>
      <svg className="hidden w-full lg:block" viewBox={`0 0 ${W + 130} ${H}`} aria-hidden>
        <Pieces id="wide" lines={right} />
      </svg>
      <svg className="w-full lg:hidden" viewBox={`0 0 ${W} ${H + 90}`} aria-hidden>
        <Pieces id="tall" lines={down} />
      </svg>
    </div>
  );
}

function Pieces({ id, lines }: { id: string; lines: string }) {
  return (
    <>
      <defs>
        <pattern id={`${id}-piece`} width={CELL} height={CELL} patternUnits="userSpaceOnUse">
          <rect width={CELL - 4} height={CELL - 4} rx={2.5} fill="var(--piece)" />
        </pattern>
        <clipPath id={`${id}-sent`}>
          <rect className="sending" width={W} height={H} />
        </clipPath>
      </defs>
      <path d={slab} fill={`url(#${id}-piece)`} opacity={0.18} />
      <path d={slab} fill={`url(#${id}-piece)`} clipPath={`url(#${id}-sent)`} />
      <path className="gathering" d={lines} pathLength={1} fill="none" stroke="var(--piece)" strokeWidth={1.5} />
    </>
  );
}

/** The share, as a ticket: its link and password, then a stub per download, the used ones torn off. */
function Ticket() {
  return (
    <div className="ticket relative mx-auto w-full max-w-md rounded-2xl bg-panel text-ink">
      <div className="space-y-4 p-5 sm:p-6">
        <p className="flex items-center gap-3">
          <FileVideo className="size-9 shrink-0 text-accent" strokeWidth={1.5} />
          <span className="min-w-0">
            <span className="block truncate font-semibold">{film.name}</span>
            <span className="text-sm text-soft">
              {size(film.size)}&emsp;{t("hero.until", { date: date(film.ends) })}
            </span>
          </span>
        </p>
        <p className="flex items-center gap-3 font-mono text-[0.8125rem] font-medium">
          <Link2 className="size-4 shrink-0 text-accent" />
          <span className="min-w-0 break-all">{link}</span>
        </p>
        <p className="flex items-center gap-3 font-mono text-[0.8125rem] font-medium">
          <LockKeyhole className="size-4 shrink-0 text-accent" />
          {password}
        </p>
      </div>
      <div className="perforation" />
      <div className="flex items-center justify-between gap-4 p-5 sm:px-6">
        <p>
          <span className="block text-sm text-soft">{t("hero.left")}</span>
          <span className="relative block font-display text-5xl leading-none font-bold tabular-nums">
            <span className="count-after">{film.max - film.used}</span>
            <span className="count-before absolute inset-0">{film.max}</span>
          </span>
        </p>
        <div className="flex gap-2">
          {Array.from({ length: film.max }, (_, i) => (
            <span key={i} className="relative h-16 w-12 rounded-md border-2 border-dashed border-line sm:w-14">
              <span className={`absolute -inset-0.5 grid place-items-center rounded-md bg-accent text-accent-ink ${i < film.used ? "torn" : ""}`}>
                <ArrowDownToLine className="size-5" />
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
