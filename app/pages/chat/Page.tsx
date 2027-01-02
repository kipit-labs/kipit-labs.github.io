import type { ReactNode } from "react";

import { Actions, Foot, pageMeta, Together, Top } from "../shared";
import { Bells, LiveChannel, Members, VoiceRoom } from "./scenes";
import { t } from "./words";
import "./page.css";

export const meta = () => pageMeta("kipitchat", { title: t("title"), description: t("description") });

export default function Page() {
  return (
    <div className="overflow-x-clip bg-background font-sans text-foreground antialiased">
      <div className="relative z-10 mx-2 mt-2 text-on-bubble sm:mx-4 sm:mt-4">
        <Top id="kipitchat" className={`${edge} h-20`} {...asked} />
      </div>
      <main>
        <Hero />
        <Section title={t("voice.title")} picture={<VoiceRoom />}>
          <p>{t("voice.join")}</p>
          <p>{t("voice.controls")}</p>
        </Section>
        <Section title={t("notify.title")} picture={<Bells />} flip>
          <p>{t("notify.levels")}</p>
          <p>{t("notify.unreads")}</p>
        </Section>
        <Section title={t("invite.title")} picture={<Members />}>
          <p>{t("invite.link")}</p>
          <p>{t("invite.roles")}</p>
        </Section>
        <Together id="kipitchat" className={`${edge} py-14 lg:py-20`} heading={heading} card="" soft="text-muted-foreground" />
        <Details />
        <Closing />
      </main>
      <Foot id="kipitchat" className={`${edge} text-muted-foreground`} />
    </div>
  );
}

const edge = "mx-auto max-w-7xl px-5 sm:px-10";
const asked = { main: "bg-(--bubble-button) text-(--bubble-button-text) hover:opacity-90", quiet: "hover:bg-on-bubble/10" };
const answered = { main: "bg-on-reply text-reply hover:opacity-90", quiet: "hover:bg-on-reply/10" };
const heading = "font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] font-bold tracking-[-0.03em] text-balance";

/** The corner a speech bubble points with, as on the icon. */
function Tail({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 64 56" className={`absolute h-14 w-16 ${className}`} fill="currentColor" aria-hidden>
      <path d="M0 0h64L10 54Q0 62 0 48Z" />
    </svg>
  );
}

function Hero() {
  return (
    <section className="relative mx-2 -mt-20 mb-20 rounded-[2rem] bg-bubble text-on-bubble sm:mx-4 lg:mb-32 lg:rounded-[2.75rem]">
      <div className={`${edge} grid grid-cols-1 gap-10 pt-28 pb-5 sm:pb-10 lg:grid-cols-[5fr_7fr] lg:gap-14 lg:pt-32 lg:pb-0`}>
        <div className="lg:pt-6 lg:pb-28">
          <h1 className="font-display text-[clamp(3rem,6vw,5.5rem)] leading-[0.94] font-extrabold tracking-[-0.04em] text-balance">
            {t("hero.title")}
          </h1>
          <p className="mt-6 max-w-[32rem] text-lg leading-relaxed text-pretty">{t("hero.text")}</p>
          <Actions id="kipitchat" {...asked} />
        </div>
        <div>
          <LiveChannel />
        </div>
      </div>
      <Tail className="top-[calc(100%-1px)] left-10 text-bubble sm:left-20" />
    </section>
  );
}

function Section({ title, children, picture, flip }: { title: string; children: ReactNode; picture: ReactNode; flip?: boolean }) {
  return (
    <section className={`${edge} grid grid-cols-1 items-center gap-10 py-14 lg:grid-cols-12 lg:gap-12 lg:py-20`}>
      <div className={flip ? "lg:order-2 lg:col-span-5 lg:col-start-8" : "lg:col-span-5"}>
        <h2 className={heading}>{title}</h2>
        <div className="mt-5 space-y-4 text-lg leading-relaxed text-pretty text-muted-foreground">{children}</div>
      </div>
      <div className={flip ? "lg:order-1 lg:col-span-6" : "lg:col-span-6 lg:col-start-7"}>{picture}</div>
    </section>
  );
}

// Translated under landing.details.<key>.
const details = ["messages", "install", "friends", "server"] as const;

function Details() {
  return (
    <section className={`${edge} py-14 lg:py-20`}>
      <h2 className={heading}>{t("details.title")}</h2>
      <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {details.map((d) => (
          <div key={d} className="border-t pt-5">
            <dt className="font-display text-xl font-semibold tracking-tight">{t(`details.${d}.term`)}</dt>
            <dd className="mt-2 leading-relaxed text-muted-foreground">{t(`details.${d}.text`)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Closing() {
  return (
    <section className="relative mx-2 mt-10 mb-24 rounded-[2rem] bg-reply text-on-reply sm:mx-4 lg:rounded-[2.75rem]">
      <div className={`${edge} py-20 lg:py-28`}>
        <h2 className="font-display text-[clamp(2.75rem,7vw,6rem)] leading-[0.94] font-extrabold tracking-[-0.04em] text-balance">
          {t("closing.title")}
        </h2>
        <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-pretty">{t("closing.text")}</p>
        <Actions id="kipitchat" {...answered} />
      </div>
      <Tail className="top-[calc(100%-1px)] right-10 -scale-x-100 text-reply sm:right-20" />
    </section>
  );
}
