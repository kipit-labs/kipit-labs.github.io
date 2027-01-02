import type { ReactNode } from "react";

import type { AppId } from "~/lib/apps";

import { Actions, Foot, Together, Top } from "./shared";

// The page of Spend, Docs and Trip: a field of the app's colour, its edge under a picture of the app, and the field
// again at the end. Its colours are the page's own (page.css).

const headline = "font-display font-bold tracking-[-0.035em] text-balance";
const heading = `${headline} text-[clamp(2rem,3.8vw,3.25rem)] leading-none`;
const container = "mx-auto max-w-7xl px-4 sm:px-8";
/** On the field, focus rings take its ink. */
const onField = "bg-field text-on-field [&_:focus-visible]:outline-on-field";
const buttons = { main: "bg-action text-on-action hover:opacity-90", quiet: "hover:bg-on-field/10" };

export function Field({ id, hero, details, closing, children }: {
  id: AppId;
  /** width: the headline's, in ch; edge: how far the picture hangs over the field's edge. */
  hero: { title: string; text: string; width: string; edge: string; picture: ReactNode };
  details: { title: string; list: { term: string; text: string }[] };
  closing: { title: string; text: string; drawing: ReactNode };
  children: ReactNode;
}) {
  return (
    <div className="bg-page font-sans text-ink antialiased">
      <div className={onField}>
        <Top id={id} className={`${container} py-4`} {...buttons} />
      </div>
      <main>
        <section className="relative">
          <div aria-hidden className={`absolute inset-x-0 top-0 bg-field ${hero.edge} lg:bottom-16`} />
          <div className={`${container} relative grid gap-12 pt-10 text-on-field sm:pt-14 lg:grid-cols-12 lg:gap-8 lg:pt-12 [&_:focus-visible]:outline-on-field`}>
            <div className="lg:col-span-7">
              <h1 className={`${headline} text-[clamp(2.75rem,6.6vw,6rem)] leading-[0.94]`} style={{ maxWidth: hero.width }}>
                {hero.title}
              </h1>
              <p className="mt-6 max-w-[33rem] text-lg leading-relaxed text-pretty text-on-field-soft sm:text-xl">{hero.text}</p>
              <Actions id={id} {...buttons} />
            </div>
            <div className="lg:col-span-5 lg:pt-8">{hero.picture}</div>
          </div>
        </section>
        <div className="pt-6 md:pt-10">{children}</div>
        <Together id={id} className={`${container} py-14 md:py-20`} heading={heading} card="border-line" soft="text-soft" />
        <section className={`${container} py-14 md:py-20`}>
          <h2 className={heading}>{details.title}</h2>
          <dl className="mt-10 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
            {details.list.map((d) => (
              <div key={d.term} className="border-t border-line py-6">
                <dt className="font-display text-xl font-semibold tracking-tight">{d.term}</dt>
                <dd className="mt-2 leading-relaxed text-pretty text-soft">{d.text}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className={`${onField} relative mt-10 overflow-hidden`}>
          {closing.drawing}
          <div className={`${container} relative py-20 md:py-28`}>
            <h2 className={`${headline} max-w-[13ch] text-[clamp(2.5rem,5.6vw,5rem)] leading-[0.95]`}>{closing.title}</h2>
            <p className="mt-5 max-w-[30rem] text-lg leading-relaxed text-on-field-soft">{closing.text}</p>
            <Actions id={id} {...buttons} />
          </div>
        </section>
      </main>
      <Foot id={id} className={`${container} text-soft`} />
    </div>
  );
}

/** Words on one side, a picture of the app on the other; flip puts the picture first. */
export function Section({ title, aside, flip, children }: { title: string; aside: ReactNode; flip?: boolean; children: ReactNode }) {
  return (
    <section className={`${container} grid items-center gap-10 py-14 md:py-20 lg:grid-cols-12`}>
      <div className={flip ? "lg:order-2 lg:col-span-5 lg:col-start-8" : "lg:col-span-5"}>
        <h2 className={heading}>{title}</h2>
        <div className="mt-5 max-w-[36rem] space-y-4 text-lg leading-relaxed text-pretty text-soft">{children}</div>
      </div>
      <div className={flip ? "min-w-0 lg:order-1 lg:col-span-6" : "min-w-0 lg:col-span-6 lg:col-start-7"}>{aside}</div>
    </section>
  );
}
