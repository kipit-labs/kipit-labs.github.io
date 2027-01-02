import { Foot, pageMeta, Together } from "../shared";
import { Hero } from "./Hero";
import { edge } from "./parts";
import { Closing, Details, Recipient, Terms, Watch } from "./sections";
import { t } from "./words";
import "./page.css";

export const meta = () => pageMeta("kipitshare", { title: t("title"), description: t("description") });

export default function Page() {
  return (
    <>
      <main>
        <Hero />
        <Terms />
        <Recipient />
        <Watch />
        <Together
          id="kipitshare"
          className={`${edge} pt-16 md:pt-24`}
          heading="font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] font-bold tracking-[-0.03em] text-balance"
          card="border-line bg-panel"
          soft="text-soft"
        />
        <Details />
        <Closing />
      </main>
      <Foot id="kipitshare" className={`${edge} text-soft`} />
    </>
  );
}
