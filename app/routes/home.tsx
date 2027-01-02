import type { CSSProperties } from "react";
import { AppLogo, LabLogo } from "~/components/logos";
import { Picker } from "~/components/Picker";
import { APPS, appOf, DEMO, dotOf, KIPIT, MENU, OWN, pageOf, STORY } from "~/lib/apps";
import { DESCRIPTION, GITHUB, SITE_URL, TITLE, seo } from "~/lib/site";
import type { Route } from "./+types/home";
import "~/styles/site.css";

export const meta: Route.MetaFunction = () => [
  ...seo({ title: TITLE, description: DESCRIPTION, path: "/" }),
  {
    "script:ld+json": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": `${SITE_URL}/#org`,
          name: "kipit labs",
          url: `${SITE_URL}/`,
          logo: `${SITE_URL}/logo.png`,
          sameAs: [GITHUB],
        },
        { "@type": "WebSite", name: "kipit", url: `${SITE_URL}/`, publisher: { "@id": `${SITE_URL}/#org` } },
        {
          "@type": "SoftwareApplication",
          name: "kipit",
          description: DESCRIPTION,
          url: `${SITE_URL}/`,
          applicationCategory: "LifestyleApplication",
          operatingSystem: "Linux, Docker",
          featureList: APPS.map((a) => `${a.name}: ${a.text}`),
          offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" },
          license: "https://opensource.org/licenses/MIT",
          author: { "@id": `${SITE_URL}/#org` },
        },
      ],
    },
  },
];

/** A picture of kipit, as light or dark as the page. */
function Picture({ name, alt, width, height, className, eager }: { name: string; alt: string; width: number; height: number; className?: string; eager?: boolean }) {
  return (
    <picture className={className}>
      <source srcSet={`/kipit/dark-${name}.webp`} media="(prefers-color-scheme: dark)" />
      <img src={`/kipit/light-${name}.webp`} alt={alt} width={width} height={height} loading={eager ? undefined : "lazy"} decoding="async" />
    </picture>
  );
}

function Actions() {
  return (
    <div className="go">
      {DEMO && (
        <a className="button main" href={DEMO}>
          Try the demo
        </a>
      )}
      <a className={DEMO ? "button" : "button main"} href={`${KIPIT}#readme`}>
        Install it
      </a>
      {!DEMO && (
        <a className="button" href="#story">
          See how it works
        </a>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <div className="wrap">
      <header className="top">
        <a className="brand" href="/" aria-label="kipit home">
          <LabLogo size={34} />
          kipit
        </a>
        <nav aria-label="Main">
          <a href="#story">How it works</a>
          <a href="#apps">Apps</a>
          <a href="#yours">Yours</a>
          <a href={GITHUB}>GitHub</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <h1>One app for your friends.</h1>
          <div>
            <p>Chat, trips, shared money, papers, hikes, workouts and big files. On your own server, with only the apps you want.</p>
            <Actions />
          </div>
        </section>
        <div className="stage">
          <Picture className="big" name="hero" width={1920} height={1200} eager alt="A trip in kipit: the plan, a vote and the shared costs on one page" />
          <Picture className="phone" name="phone" width={780} height={1600} eager alt="The same group's chat on a phone" />
        </div>

        <section id="story" className="section" aria-labelledby="story-title">
          <h2 id="story-title">One weekend, start to finish</h2>
          <p className="lead">Three friends, one hut in the mountains. You make the group once, and every app has it.</p>
          <ol className="story">
            {STORY.map((s) => (
              <li key={s.app} style={{ "--dot": dotOf(s.app) } as CSSProperties}>
                <div className="say">
                  <a className="in" href={pageOf(s.app)}>
                    <AppLogo id={s.app} size={28} />
                    {appOf(s.app).name}
                  </a>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
                <Picture className={`pic ${s.picture}`} name={s.picture} width={s.width} height={s.height} alt={s.alt} />
              </li>
            ))}
          </ol>
        </section>

        <section id="apps" className="section" aria-labelledby="apps-title">
          <h2 id="apps-title">Take only what you need</h2>
          <p className="lead">Each app is its own small server. Leave one out and it isn’t in the menu. Add it later, and it starts working with the others.</p>
          <Picker />
          <nav className="each" aria-label="A page for each app">
            <span>See each one:</span>
            {MENU.map((id) => (
              <a key={id} href={pageOf(id)}>
                <AppLogo id={id} size={26} />
                {appOf(id).name}
              </a>
            ))}
          </nav>
        </section>

        <section id="yours" className="section" aria-labelledby="yours-title">
          <h2 id="yours-title">Yours, not rented</h2>
          <ul className="own">
            {OWN.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="try">
          <div>
            <h2>{DEMO ? "Look around first" : "Ready when you are"}</h2>
            <p>
              {DEMO
                ? "The demo opens in your browser with made-up friends. No account, and nothing you do there is kept."
                : "Start with one app and two friends. The rest can come later, and everything you put in stays with you."}
            </p>
            <Actions />
          </div>
          <LabLogo size={210} />
        </section>

        <p className="also">
          <span>Also from kipit labs:</span>
          <span>
            <a href={`${SITE_URL}/kipitiny/`}>kipitiny</a> runs all this, and your other apps, on one server.
          </span>
          <span>
            <a href={`${GITHUB}/kipitidy`}>kipitidy</a> is the UI kit.
          </span>
        </p>
      </main>

      <footer>
        <span>kipit labs, MIT licensed</span>
        <a href={GITHUB}>github.com/kipit-labs</a>
      </footer>
    </div>
  );
}
