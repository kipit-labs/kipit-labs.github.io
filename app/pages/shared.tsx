import { AppLogo, LabLogo } from "~/components/logos";
import { appOf, DEMO, KIPIT, MENU, pageOf, type AppId } from "~/lib/apps";
import { GITHUB, seo } from "~/lib/site";

import { TOGETHER } from "./together";

// What the page of every app has. Each gives it its own looks, in classes.

export const pageMeta = (id: AppId, { title, description }: { title: string; description: string }) => seo({ title, description, path: pageOf(id), image: `/og/${appOf(id).name.toLowerCase()}.png` });

const demoOf = (id: AppId) => DEMO + appOf(id).name.toLowerCase();
const INSTALL = `${KIPIT}#install`;

/** kipit, the app, then the ways on. On phones the hero's own button, just below, is enough. */
export function Top({ id, className, main, quiet }: { id: AppId; className: string; main: string; quiet: string }) {
  return (
    <header className={`flex items-center justify-between gap-3 ${className}`}>
      <p className="flex items-center gap-2 font-display text-lg font-bold tracking-tight">
        <a href="/" className="flex items-center gap-2 rounded-md">
          <LabLogo size={28} />
          kipit
        </a>
        <span aria-hidden className="font-normal opacity-45">
          /
        </span>
        <span>{appOf(id).name}</span>
      </p>
      <nav aria-label="Main" className="flex items-center gap-1 text-sm font-medium">
        <a href="/#apps" className={`rounded-full px-3 py-2.5 whitespace-nowrap ${quiet}`}>
          All apps
        </a>
        <a href={INSTALL} className={`rounded-full px-3 py-2.5 whitespace-nowrap max-sm:hidden ${quiet}`}>
          Install
        </a>
        <a href={demoOf(id)} className={`rounded-full px-4 py-2.5 whitespace-nowrap max-sm:hidden ${main}`}>
          Try the demo
        </a>
      </nav>
    </header>
  );
}

export function Actions({ id, main, quiet }: { id: AppId; main: string; quiet: string }) {
  return (
    <div className="mt-8 flex flex-wrap items-center gap-2">
      <a href={demoOf(id)} className={`rounded-full px-6 py-3.5 font-semibold ${main}`}>
        Try the demo
      </a>
      <a href={INSTALL} className={`rounded-full px-5 py-3.5 font-semibold ${quiet}`}>
        Install it
      </a>
    </div>
  );
}

const columns: Record<number, string> = { 2: "sm:grid-cols-2", 3: "md:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" };

/** What the app does with the others. */
export function Together({ id, className, heading, card, soft }: { id: AppId; className: string; heading: string; card: string; soft: string }) {
  const list = TOGETHER[id];
  return (
    <section className={className}>
      <h2 className={heading}>Better with the others</h2>
      <ul className={`mt-10 grid gap-5 ${columns[list.length]}`}>
        {list.map((l) => (
          <li key={l.title} className={`rounded-3xl border p-6 ${card}`}>
            <div className="flex items-center gap-2">
              {l.with ? (
                <>
                  <AppLogo id={id} size={36} />
                  <span aria-hidden className="text-xl opacity-50">
                    +
                  </span>
                  <AppLogo id={l.with} size={36} />
                </>
              ) : (
                <LabLogo size={36} />
              )}
            </div>
            <h3 className="mt-5 font-display text-xl font-bold tracking-tight">{l.title}</h3>
            <p className={`mt-2 leading-relaxed text-pretty ${soft}`}>{l.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** The other apps, then whose it is. */
export function Foot({ id, className }: { id: AppId; className: string }) {
  return (
    <footer className={`py-8 text-sm ${className}`}>
      <nav aria-label="Other apps">
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <li>More of kipit</li>
          {MENU.filter((o) => o !== id).map((o) => (
            <li key={o}>
              <a href={pageOf(o)} className="flex items-center gap-1.5 rounded py-1 font-semibold underline-offset-4 hover:underline">
                <AppLogo id={o} size={22} />
                {appOf(o).name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <span className="flex items-center gap-2">
          <LabLogo size={20} />
          kipit labs, MIT licensed
        </span>
        <a href={`${GITHUB}/${id}`} className="rounded py-1 underline underline-offset-4">
          Source code on GitHub
        </a>
      </div>
    </footer>
  );
}
