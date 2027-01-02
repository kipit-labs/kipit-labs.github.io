import { ArrowRight, CalendarOff, Image, Search, TagIcon } from "lucide-react";
import type { CSSProperties } from "react";

import type { Texts } from "./Page";

const card = "rounded-3xl border border-line bg-card text-ink";

const colours: Record<string, string> = { Water: "#0ea5e9", Eau: "#0ea5e9", Work: "#8b5cf6", Travail: "#8b5cf6" };

function Tag({ name }: { name: string }) {
  const colour = colours[name] ?? "#10b981";
  return (
    <span
      className="inline-block rounded-lg border px-2 py-0.5 text-sm font-medium"
      style={{
        // Mixed with the ink, so the name reads in both themes.
        color: `color-mix(in oklab, ${colour} 55%, var(--ink))`,
        background: `color-mix(in oklab, ${colour} 14%, transparent)`,
        borderColor: `color-mix(in oklab, ${colour} 40%, transparent)`,
      }}
    >
      {name}
    </span>
  );
}

// Each sheet lies its own way, the last one on top.
const lies = ["-rotate-2 mr-8", "rotate-[1.5deg] ml-8 -mt-7", "-rotate-1 mr-3 ml-2 -mt-7"];

/** A search, and the papers it finds with the word marked on them. */
export function Found({ t }: { t: Texts["search"] }) {
  return (
    <figure aria-label={t.alt} className="mx-auto w-full max-w-[31rem]">
      <div className="relative z-10 flex items-center gap-3 rounded-2xl bg-card px-5 py-4 text-ink shadow-[0_18px_40px_-18px_rgb(10_14_45/0.7)]">
        <Search aria-hidden className="size-5 shrink-0 text-soft" />
        <span className="flex-1 text-xl font-medium">
          <span className="typed inline-block">{t.query}</span>
        </span>
        <span className="text-sm text-soft">{t.found}</span>
      </div>
      <ul className="mt-6">
        {t.papers.map((p, n) => (
          <li key={p.title} className={`lift ${lies[n]}`}>
            <div className={`paper bg-paper px-6 pt-5 text-on-paper sm:px-7 ${n === t.papers.length - 1 ? "pb-8" : "pb-12"}`}>
              <p className="pr-6 font-paper text-lg leading-snug font-bold">{p.title}</p>
              <p className="text-sm text-on-paper-soft">{p.date}</p>
              <p className="mt-3 font-paper text-[1.0625rem] leading-relaxed">
                {p.before}
                <mark className="marked bg-transparent px-0.5 text-inherit" style={{ "--n": n } as CSSProperties}>
                  {p.word}
                </mark>
                {p.after}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}

/** A photo under its phone's name, and the document made of it. */
export function FromPhoto({ t }: { t: Texts["read"] }) {
  return (
    <figure aria-label={t.alt}>
      <div className="rounded-3xl bg-field px-6 pt-6 pb-14 text-on-field sm:px-8">
        <p className="text-sm text-on-field-soft">{t.added}</p>
        <p className="mt-2 flex items-center gap-3 font-mono text-sm sm:text-base">
          <Image aria-hidden className="size-5 shrink-0" />
          <span className="min-w-0 break-all">IMG_20261114_183022.jpg</span>
        </p>
      </div>
      <div className={`${card} relative mx-3 -mt-8 p-5 sm:mx-6 sm:p-7`}>
        <p className="text-sm text-soft">{t.kept}</p>
        <div className="mt-4 flex items-start gap-5">
          <div aria-hidden className="lift w-24 shrink-0 sm:w-28">
            <div className="paper flex aspect-[1/1.35] flex-col gap-1.5 bg-paper p-3 font-paper text-[0.4375rem] leading-tight text-on-paper [--fold:1rem]">
              <span className="pr-5 text-[0.5rem] font-bold">{t.from}</span>
              <span>{t.about}</span>
              <span>{t.date}</span>
              {["w-full", "w-11/12", "w-full", "w-2/3"].map((w, i) => (
                <span key={i} className={`h-0.5 bg-on-paper/20 ${w} ${i ? "" : "mt-1.5"}`} />
              ))}
            </div>
          </div>
          <div className="min-w-0">
            <p className="font-display text-xl leading-tight font-semibold tracking-tight">
              {t.from}, {t.about}
            </p>
            <p className="mt-1.5 mb-3 text-soft">{t.date}</p>
            <Tag name={t.tag} />
          </div>
        </div>
      </div>
    </figure>
  );
}

export function Rules({ t }: { t: Texts["rules"] }) {
  return (
    <figure aria-label={t.alt} className={`${card} p-5 sm:p-7`}>
      <div className="flex justify-between gap-4 text-sm text-soft">
        <span>{t.words}</span>
        <span>{t.tag}</span>
      </div>
      <ul className="mt-2 divide-y divide-line border-t border-line">
        {t.list.map((r) => (
          <li key={r.tag} className="flex items-center gap-4 pt-4 pb-4 last:pb-0">
            <span className="font-paper text-lg text-on-paper">
              <span className="rounded-sm bg-marker px-1.5 py-0.5">{r.words}</span>
            </span>
            <ArrowRight aria-hidden className="ml-auto size-4 shrink-0 text-soft" />
            <Tag name={r.tag} />
          </li>
        ))}
      </ul>
    </figure>
  );
}

export function ToSort({ t }: { t: Texts["sort"] }) {
  const missing = "inline-flex items-center gap-1.5 rounded-lg border border-dashed border-soft/60 px-2 py-0.5 text-sm text-soft";
  return (
    <figure aria-label={t.alt} className={`${card} p-5 sm:p-7`}>
      <figcaption className="flex items-center justify-between font-display text-2xl font-bold tracking-tight">
        {t.name}
        <span className="grid size-8 place-items-center rounded-full bg-action font-sans text-sm font-semibold tracking-normal text-on-action">{t.list.length}</span>
      </figcaption>
      <ul className="mt-4 divide-y divide-line border-t border-line">
        {t.list.map((d) => (
          <li key={d.title} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-4 pb-4 last:pb-0">
            <span>
              <span className="block font-medium">{d.title}</span>
              {d.date && <span className="text-sm text-soft">{d.date}</span>}
            </span>
            <span className="flex flex-wrap gap-2">
              <span className={missing}>
                <TagIcon aria-hidden className="size-3.5" />
                {t.noTag}
              </span>
              {!d.date && (
                <span className={missing}>
                  <CalendarOff aria-hidden className="size-3.5" />
                  {t.noDate}
                </span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
