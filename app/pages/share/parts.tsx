import type { ReactNode } from "react";

export const edge = "mx-auto max-w-7xl px-4 sm:px-8";
export const buttons = { main: "bg-cta text-cta-ink hover:opacity-90", quiet: "hover:bg-current/10" };

/** Text on one side, a drawing of the app on the other; flip puts the drawing first from md. */
export function Section({ title, text, more, alt, flip, children }: { title: string; text: string; more: string; alt: string; flip?: boolean; children: ReactNode }) {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-8 md:grid-cols-12 md:gap-8 md:py-18">
      <div className={flip ? "md:order-2 md:col-span-5 md:col-start-8" : "md:col-span-5"}>
        <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] font-bold tracking-[-0.03em] text-balance">{title}</h2>
        <div className="mt-5 space-y-4 text-lg leading-relaxed text-pretty text-soft">
          <p>{text}</p>
          <p>{more}</p>
        </div>
      </div>
      <figure role="img" aria-label={alt} className={flip ? "md:order-1 md:col-span-6" : "md:col-span-6 md:col-start-7"}>
        {children}
      </figure>
    </section>
  );
}
