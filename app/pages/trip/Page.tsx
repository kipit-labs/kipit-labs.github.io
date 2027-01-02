import { Field, Section } from "../Field";
import { pageMeta } from "../shared";
import { DatePoll, Mine, OnTheDay, ToADay } from "./visuals";
import t from "./words.json";
import "./page.css";

export type Texts = typeof t;

export const meta = () => pageMeta("kipitrip", t);

/** The icon's calendar. */
const drawing = (
      <svg
        viewBox="4 8 13 14"
        aria-hidden
        className="absolute right-24 -bottom-16 h-full opacity-40 max-lg:hidden"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.1}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="5.5" y="10.5" width="10" height="10" rx="1.6" />
        <path d="M8.3 9v3M12.7 9v3" />
        <circle cx="12.4" cy="17.2" r="1.4" fill="currentColor" stroke="none" />
      </svg>
);

export default function Page() {
  return (
    <Field
      id="kipitrip"
      hero={{ ...t.hero, width: "10ch", edge: "bottom-32", picture: <DatePoll t={t.poll} /> }}
      details={t.details}
      closing={{ ...t.closing, drawing }}
    >
            <Section title={t.day.title} aside={<OnTheDay t={t.day} />}>
              <p>{t.day.text}</p>
              <p>{t.day.offline}</p>
            </Section>
            <Section title={t.ideas.title} aside={<ToADay t={t.ideas} />} flip>
              <p>{t.ideas.text}</p>
              <p>{t.ideas.move}</p>
            </Section>
            <Section title={t.todos.title} aside={<Mine t={t.todos} />}>
              <p>{t.todos.text}</p>
              <p>{t.todos.tell}</p>
            </Section>
    </Field>
  );
}
