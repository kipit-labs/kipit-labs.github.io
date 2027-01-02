import { Field, Section } from "../Field";
import { pageMeta } from "../shared";
import { BankFile, Month, Split, Trip } from "./visuals";
import { t } from "./words";
import "./page.css";

export const meta = () => pageMeta("kipitspend", { title: t("title"), description: t("description") });

// Worded under details.<key>.
const details = ["recurring", "currency", "links", "months", "export", "install"].map((d) => ({ term: t(`details.${d}.term`), text: t(`details.${d}.text`) }));

/** The icon's two arrows: money in, money out. */
const arrows = (
      <svg
        viewBox="0 0 44 40"
        aria-hidden
        className="absolute -right-10 bottom-0 h-full opacity-20 max-md:hidden lg:right-10 lg:opacity-100"
        fill="none"
        stroke="currentColor"
        strokeWidth={4}
      >
        <path d="M12 44V10M3 19l9-9 9 9" />
        <path d="M30 -4V30M21 21l9 9 9-9" opacity={0.35} />
      </svg>
);

export default function Page() {
  return (
    <Field
      id="kipitspend"
      hero={{ title: t("hero.title"), text: t("hero.text"), width: "12ch", edge: "bottom-40", picture: <Trip /> }}
      details={{ title: t("details.title"), list: details }}
      closing={{ title: t("closing.title"), text: t("closing.text"), drawing: arrows }}
    >
      <Section title={t("split.title")} aside={<Split />}>
        <p>{t("split.parts")}</p>
        <p>{t("split.rules")}</p>
      </Section>
      <Section title={t("month.title")} aside={<Month />} flip>
        <p>{t("month.text")}</p>
        <p>{t("month.private")}</p>
      </Section>
      <Section title={t("bank.title")} aside={<BankFile />}>
        <p>{t("bank.text")}</p>
        <p>{t("bank.again")}</p>
      </Section>
    </Field>
  );
}
