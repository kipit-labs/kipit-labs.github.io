import type { CSSProperties } from "react";
import { KMark } from "~/components/KMark";
import { LabLogo, ProjectLogo } from "~/components/logos";
import { PROJECTS, colorOf, type Project } from "~/lib/projects";
import { DESCRIPTION, GITHUB, SITE_URL, seo } from "~/lib/site";
import type { Route } from "./+types/home";

export const meta: Route.MetaFunction = () => [
  ...seo({
    title: `kipit labs, self-hosted tools: ${PROJECTS.map((p) => p.name).join(", ")}`,
    description: DESCRIPTION,
    path: "/",
  }),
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
          description: DESCRIPTION,
          sameAs: [GITHUB],
        },
        { "@type": "WebSite", name: "kipit labs", url: `${SITE_URL}/`, publisher: { "@id": `${SITE_URL}/#org` } },
        ...PROJECTS.map((p) => ({
          "@type": "SoftwareSourceCode",
          name: p.name,
          description: p.description,
          codeRepository: `${GITHUB}/${p.id}`,
          url: p.links[0].href,
          license: "https://opensource.org/licenses/MIT",
          author: { "@id": `${SITE_URL}/#org` },
        })),
      ],
    },
  },
];

/** Every project with a website gets a band, in PROJECTS' order; those with none, a line at the end. */
const BANDS = PROJECTS.filter((p) => p.tagline);
const LINES = PROJECTS.filter((p) => !p.tagline);

function Links({ project: p, first }: { project: Project; first?: string }) {
  return (
    <div className="links">
      {p.links.map((l, i) => (
        <a key={l.href} href={l.href} className={i === 0 ? first : undefined}>
          {l.label}
          <span className="sr-only"> of {p.name}</span>
        </a>
      ))}
    </div>
  );
}

/** An app: its website's top as a picture, its headline, and the way there; flip puts the picture on the right. */
function App({ project: p, flip }: { project: Project; flip: boolean }) {
  return (
    <article id={p.id} className={flip ? "app flip" : "app"} style={{ "--dot": colorOf(p.slot) } as CSSProperties}>
      {/* The Website link below says the same to screen readers and keyboards. */}
      <a className="shot" href={p.links[0].href} tabIndex={-1} aria-hidden="true">
        <img src={`/apps/${p.id}.webp`} alt="" width={1200} height={630} loading="lazy" decoding="async" />
      </a>
      <div className="app-text">
        <div className="app-name">
          <ProjectLogo id={p.id} color={colorOf(p.slot)} size={40} />
          <h3>{p.name}</h3>
        </div>
        <p className="tagline">{p.tagline}</p>
        <p>{p.description}</p>
        <Links project={p} first="go" />
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <div className="wrap">
      <header className="top">
        <a className="brand" href="/" aria-label="kipit labs home">
          <LabLogo />
          kipit labs
        </a>
        <nav aria-label="Main">
          <a href="#apps">Projects</a>
          <a href={GITHUB}>GitHub</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-text">
            <p className="eyebrow">Open source, self-hosted</p>
            {/* The GitHub organization's description (DESCRIPTION), split into a title and a line. */}
            <h1>
              <span className="sr-only">kipit labs: </span>Keep it simple.
            </h1>
            <p className="lede">Self-made tools I use every day, shared in case you need them too.</p>
            <nav className="chips" aria-label="Projects">
              {PROJECTS.map((p) => (
                <a key={p.id} href={`#${p.id}`} style={{ "--dot": colorOf(p.slot) } as CSSProperties}>
                  <ProjectLogo id={p.id} color={colorOf(p.slot)} size={40} />
                  {p.name}
                </a>
              ))}
            </nav>
          </div>
          <KMark />
        </section>

        <section id="apps" className="group" aria-labelledby="apps-title">
          <h2 id="apps-title" className="sr-only">
            Projects
          </h2>
          {BANDS.map((p, i) => (
            <App key={p.id} project={p} flip={i % 2 === 1} />
          ))}
          {LINES.map((p) => (
            <article key={p.id} id={p.id} className="kit" style={{ "--dot": colorOf(p.slot) } as CSSProperties}>
              <ProjectLogo id={p.id} color={colorOf(p.slot)} size={48} />
              <div>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
              </div>
              <Links project={p} />
            </article>
          ))}
        </section>
      </main>

      <footer>
        <span>kipit labs&emsp;MIT licensed</span>
        <a href={GITHUB}>github.com/kipit-labs</a>
      </footer>
    </div>
  );
}
