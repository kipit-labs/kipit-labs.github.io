import { Field, Section } from "../Field";
import { pageMeta } from "../shared";
import { Found, FromPhoto, Rules, ToSort } from "./visuals";
import t from "./words.json";
import "./page.css";

export type Texts = typeof t;

export const meta = () => pageMeta("kipitdocs", t);

/** The icon's page. */
const drawing = (
      <svg
        viewBox="4 10 11 12"
        aria-hidden
        className="absolute right-24 -bottom-16 h-full max-lg:hidden"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.1}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M10 11H6.7a1.2 1.2 0 0 0-1.2 1.2v7.1a1.2 1.2 0 0 0 1.2 1.2h5.4a1.2 1.2 0 0 0 1.2-1.2v-5zM10 11v3.3h3.3" />
        <path d="M8 17.4h2.8" opacity={0.45} />
      </svg>
);

export default function Page() {
  return (
    <Field
      id="kipitdocs"
      hero={{ ...t.hero, width: "11ch", edge: "bottom-32", picture: <Found t={t.search} /> }}
      details={t.details}
      closing={{ ...t.closing, drawing }}
    >
            <Section title={t.read.title} aside={<FromPhoto t={t.read} />}>
              <p>{t.read.text}</p>
              <p>{t.read.yours}</p>
            </Section>
            <Section title={t.rules.title} aside={<Rules t={t.rules} />} flip>
              <p>{t.rules.text}</p>
              <p>{t.rules.before}</p>
            </Section>
            <Section title={t.sort.title} aside={<ToSort t={t.sort} />}>
              <p>{t.sort.text}</p>
              <p>{t.sort.nothing}</p>
            </Section>
    </Field>
  );
}
