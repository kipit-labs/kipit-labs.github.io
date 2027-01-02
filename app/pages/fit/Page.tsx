import type { ReactNode } from "react";

import { Actions, Foot, pageMeta, Together, Top } from "../shared";
import { Barbell, LiveSet } from "./Hero";
import { FeedPanel, RecordsPanel, RoutinePanel } from "./panels";
import { t } from "./words";
import "./page.css";

export const meta = () => pageMeta("kipitfit", { title: t("title"), description: t("description") });

const buttons = { main: "bg-mint text-[#16161a] hover:bg-[#6be3c6]", quiet: "hover:bg-white/10" };

export default function Page() {
  return (
    <div className="bg-paper font-sans text-ink antialiased">
      <div className="hero absolute inset-x-0 top-0 z-20 text-[#f7f2f8]">
        <Top id="kipitfit" className="mx-auto max-w-7xl px-4 py-4 sm:px-8" {...buttons} />
      </div>
      <main>
        <Hero />
        <Section title={t("plan.title")} aside={<RoutinePanel />}>
          <p>{t("plan.routines")}</p>
          <p>{t("plan.live")}</p>
        </Section>
        <Section title={t("records.title")} aside={<RecordsPanel />} flip>
          <p>{t("records.text")}</p>
          <p>{t("records.stats")}</p>
        </Section>
        <Section title={t("friends.title")} aside={<FeedPanel />}>
          <p>{t("friends.feed")}</p>
          <p>{t("friends.visibility")}</p>
        </Section>
        <Together
          id="kipitfit"
          className="mx-auto max-w-7xl px-4 pt-14 pb-20 sm:px-8 lg:pt-20 lg:pb-28"
          heading="font-display text-[clamp(2rem,4vw,3.25rem)] leading-none font-bold tracking-[-0.03em] text-balance"
          card="border-line bg-card"
          soft="text-ink-soft"
        />
        <Details />
        <Closing />
      </main>
      <Foot id="kipitfit" className="mx-auto max-w-7xl px-4 text-ink-soft sm:px-8" />
    </div>
  );
}

function Hero() {
  return (
    <section className="hero overflow-hidden bg-plum text-[#f7f2f8]">
      <div className="mx-auto grid max-w-7xl px-4 pt-28 pb-12 sm:px-8 lg:min-h-[min(50rem,100svh)] lg:grid-cols-12 lg:items-center lg:pt-20 lg:pb-14">
        <div className="relative z-10 lg:col-span-6">
          <h1 className="font-display text-[clamp(3.25rem,7.4vw,6.5rem)] leading-[0.92] font-bold tracking-[-0.035em] whitespace-pre-line">
            {t("hero.title")}
          </h1>
          <p className="mt-6 max-w-[32rem] text-lg leading-relaxed text-pretty text-[#d3c6d8]">{t("hero.text")}</p>
          <Actions id="kipitfit" {...buttons} />
        </div>
        <div className="relative mt-10 lg:col-span-6 lg:mt-0">
          {/* The bar runs off the right edge of the screen. */}
          <div className="-mr-4 ml-[-12%] sm:-mr-8 lg:-mr-[calc(max(0px,(100vw-80rem)/2)+2rem)] lg:-ml-24">
            <Barbell />
          </div>
          <div className="relative z-10 mx-auto -mt-[16%] max-w-[27rem] sm:mr-4 lg:-mt-[24%] lg:mr-0">
            <LiveSet />
          </div>
        </div>
      </div>
    </section>
  );
}

function Section({ title, children, aside, flip }: { title: string; children: ReactNode; aside: ReactNode; flip?: boolean }) {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:py-20">
      <div className={flip ? "lg:order-2 lg:col-span-5 lg:col-start-8" : "lg:col-span-5"}>
        <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] leading-none font-bold tracking-[-0.03em] text-balance">{title}</h2>
        <div className="mt-5 max-w-[36rem] space-y-4 text-lg leading-relaxed text-pretty text-ink-soft">{children}</div>
      </div>
      <div className={flip ? "min-w-0 lg:order-1 lg:col-span-7" : "min-w-0 lg:col-span-6 lg:col-start-7"}>{aside}</div>
    </section>
  );
}

// Translated under home.details.<key>.
const details = ["plates", "offline", "library", "body", "import", "alerts"] as const;

function Details() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-8 lg:pb-28">
      <div className="border-t border-line pt-14 lg:pt-20">
        <h2 className="max-w-[18ch] font-display text-[clamp(2rem,4vw,3.25rem)] leading-none font-bold tracking-[-0.03em] text-balance">{t("details.title")}</h2>
        <dl className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {details.map((d) => (
            <div key={d}>
              <dt className="font-display text-xl font-semibold tracking-tight">{t(`details.${d}.term`)}</dt>
              <dd className="mt-2 leading-relaxed text-pretty text-ink-soft">{t(`details.${d}.text`)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="hero bg-plum text-[#f7f2f8]">
      <div className="mx-auto flex max-w-7xl flex-col items-start px-4 py-20 sm:px-8 lg:py-28">
        <h2 className="max-w-[14ch] font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] font-bold tracking-[-0.035em] text-balance">{t("closing.title")}</h2>
        <p className="mt-5 max-w-[32rem] text-lg leading-relaxed text-[#d3c6d8]">{t("closing.text")}</p>
        <Actions id="kipitfit" {...buttons} />
      </div>
    </section>
  );
}
