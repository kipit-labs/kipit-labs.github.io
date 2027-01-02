import { useState, type CSSProperties } from "react";
import { APPS, appOf, dotOf, MENU, TIES, type AppId } from "~/lib/apps";
import { AppLogo, LabLogo } from "./logos";

/** Apps to switch on and off, beside what kipit's menu then has, and what they do together. */
export function Picker() {
  const [on, setOn] = useState<readonly AppId[]>(APPS.filter((a) => a.on).map((a) => a.id));
  const ties = TIES.filter(([a, b]) => on.includes(a) && on.includes(b));
  return (
    <div className="pick">
      <fieldset className="opts">
        <legend className="sr-only">Apps</legend>
        {APPS.map(({ id, name, text }) => (
          <label key={id} style={{ "--dot": dotOf(id) } as CSSProperties}>
            <input
              type="checkbox"
              role="switch"
              checked={on.includes(id)}
              onChange={(e) => setOn(e.target.checked ? [...on, id] : on.filter((o) => o !== id))}
            />
            <AppLogo id={id} size={40} />
            <span>
              <b>{name}</b>
              <small>{text}</small>
            </span>
            <i aria-hidden="true" />
          </label>
        ))}
      </fieldset>
      <div className="seen">
        <div className="menu" aria-hidden="true">
          <LabLogo size={34} />
          {MENU.filter((id) => on.includes(id)).map((id) => (
            <AppLogo key={id} id={id} size={34} />
          ))}
        </div>
        <div className="ties">
          <h3>What they do together</h3>
          <ul aria-live="polite">
            {ties.map(([a, b, text]) => (
              <li key={text}>
                <span>
                  <AppLogo id={a} size={26} />
                  <AppLogo id={b} size={26} />
                </span>
                <span className="sr-only">
                  {appOf(a).name} and {appOf(b).name}:{" "}
                </span>
                {text}
              </li>
            ))}
          </ul>
          {ties.length === 0 && (
            <p>{on.length > 1 ? "Nothing shared between these yet. They still have the same groups, one search and one bell." : "Pick two to see."}</p>
          )}
        </div>
      </div>
    </div>
  );
}
