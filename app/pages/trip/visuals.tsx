import { Check, GripVertical, ThumbsUp, X } from "lucide-react";
import type { CSSProperties } from "react";

import type { Texts } from "./Page";

const card = "rounded-3xl border border-line bg-card text-ink";

/** The made-up friends, each with a colour of their own. */
const looks: Record<string, string> = { A: "bg-[#f0a6ca]", L: "bg-[#8ad4c8]", T: "bg-[#f9c074]", I: "bg-[#b9b3f5]" };

const Face = ({ name }: { name: string }) => (
  <span aria-hidden className={`grid size-8 shrink-0 place-items-center rounded-lg text-sm font-bold text-[#1c1c21] ${looks[name[0]]}`}>
    {name[0]}
  </span>
);

const marks = {
  y: { icon: <Check className="size-4" strokeWidth={3} />, look: "bg-good text-on-good" },
  m: { icon: <span className="font-bold">?</span>, look: "bg-doubt text-[#1c1c21]" },
  n: { icon: <X className="size-4" />, look: "border border-line text-soft" },
};

/** The dates everyone answered, the best one to choose. */
export function DatePoll({ t }: { t: Texts["poll"] }) {
  return (
    <figure aria-label={t.alt} className={`${card} mx-auto w-full max-w-[31rem] p-5 shadow-[0_24px_50px_-24px_rgb(0_0_0/0.45)] sm:p-7`}>
      <figcaption className="font-display text-2xl font-bold tracking-tight">{t.question}</figcaption>
      <ul className="mt-4 divide-y divide-line border-t border-line">
        {t.dates.map((d, row) => (
          <li key={d.when} className="py-4 last:pb-0">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-medium">{d.when}</span>
              <span className="text-sm text-soft">{d.count}</span>
            </div>
            <div className="mt-3 flex items-center gap-2.5 sm:gap-4">
              {t.friends.map((name, n) => {
                const mark = marks[d.answers[n] as keyof typeof marks];
                return (
                  <span key={name} className="relative pr-2.5 pb-2.5">
                    <Face name={name} />
                    <span
                      aria-hidden
                      className={`answered absolute right-0 bottom-0 grid size-6 place-items-center rounded-full bg-card text-xs ring-2 ring-card ${mark.look}`}
                      style={{ "--n": n * 3 + row } as CSSProperties}
                    >
                      {mark.icon}
                    </span>
                  </span>
                );
              })}
              <span className={`ml-auto rounded-full px-4 py-2 text-sm font-semibold ${d.best ? "bg-action text-on-action" : "border border-line"}`}>{t.choose}</span>
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}

/** What is on now, and the day around it. */
export function OnTheDay({ t }: { t: Texts["day"] }) {
  return (
    <figure aria-label={t.alt} className={`${card} p-5 sm:p-7`}>
      <figcaption className="font-display text-2xl font-bold tracking-tight">{t.date}</figcaption>
      <p className="text-soft">{t.of}</p>
      <ol className="mt-6">
        {t.list.map((e, n) => (
          <li key={e.time} className="flex gap-4">
            <span className="w-12 shrink-0 pt-0.5 text-right text-soft tabular-nums">{e.time}</span>
            <span aria-hidden className="flex flex-col items-center">
              <span className={`mt-1.5 size-3 rounded-full border-2 ${n === 1 ? "border-good bg-good" : n < 1 ? "border-soft bg-soft" : "border-soft"}`} />
              {n < t.list.length - 1 && <span className="w-px flex-1 bg-line" />}
            </span>
            <span className={n < t.list.length - 1 ? "pb-6" : ""}>
              <span className={n === 1 ? "font-display text-xl font-semibold tracking-tight" : n < 1 ? "text-soft" : "font-medium"}>{e.what}</span>
              {n === 1 && <span className="ml-3 font-medium text-good">{t.now}</span>}
              <span className="block text-soft">{e.note}</span>
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

/** An idea on its way to a day. */
export function ToADay({ t }: { t: Texts["ideas"] }) {
  const small = "rounded-xl border border-line bg-card p-3.5";
  return (
    <figure aria-label={t.alt} className="grid grid-cols-2 gap-3 sm:gap-4">
      <div className="space-y-3 rounded-3xl bg-field p-4 text-on-field sm:p-5">
        <p className="font-display text-lg font-bold tracking-tight">{t.name}</p>
        {t.list.map((i) => (
          <div key={i.what} className={`${small} text-ink`}>
            <p className="font-medium">{i.what}</p>
            <p className="mt-1.5 flex items-center gap-1.5 text-sm text-soft">
              <ThumbsUp aria-hidden className="size-4" />
              {i.votes}
            </p>
          </div>
        ))}
      </div>
      <div className="space-y-3 rounded-3xl border border-line p-4 sm:p-5">
        <p className="font-display text-lg font-bold tracking-tight">{t.day}</p>
        <div className={small}>
          <p className="text-sm text-soft tabular-nums">9:00</p>
          <p className="font-medium">{t.before}</p>
        </div>
        <div className={`${small} -ml-10 rotate-[-2.5deg] border-ink shadow-[0_18px_34px_-16px_rgb(0_0_0/0.5)] sm:-ml-16`}>
          <p className="flex items-center gap-2 font-medium">
            <GripVertical aria-hidden className="size-4 shrink-0 text-soft" />
            {t.dragged}
          </p>
        </div>
        <div className={small}>
          <p className="text-sm text-soft tabular-nums">17:00</p>
          <p className="font-medium">{t.after}</p>
        </div>
      </div>
    </figure>
  );
}

/** Who does what, and by when. */
export function Mine({ t }: { t: Texts["todos"] }) {
  return (
    <figure aria-label={t.alt} className={`${card} p-5 sm:p-7`}>
      <figcaption className="flex items-baseline justify-between gap-3">
        <span className="font-display text-2xl font-bold tracking-tight">{t.name}</span>
        <span className="text-sm text-soft">{t.count}</span>
      </figcaption>
      <ul className="mt-4 divide-y divide-line border-t border-line">
        {t.list.map((d) => (
          <li key={d.what} className="flex items-center gap-3 py-3.5 last:pb-0">
            <span aria-hidden className={`grid size-5.5 shrink-0 place-items-center rounded-md border ${d.done ? "border-action bg-action text-on-action" : "border-soft"}`}>
              {d.done && <Check className="size-3.5" strokeWidth={3} />}
            </span>
            <span className={`min-w-0 flex-1 ${d.done ? "text-soft line-through" : "font-medium"}`}>{d.what}</span>
            <span className="text-sm text-soft">{d.by}</span>
            <Face name={d.who} />
          </li>
        ))}
      </ul>
    </figure>
  );
}
