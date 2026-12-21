import { useState, type CSSProperties } from "react";
import { CELLS, bySlot, colorOf, rowOf } from "~/lib/projects";
import { ProjectLogo } from "./logos";

/** Grid step of the big K: a 64px cell plus the 12px gap. */
const STEP = 76;

/**
 * The big K of the hero: a taken dot opens its project's website and shows a
 * card of the project on hover or focus; a free dot is drawn as a ring.
 */
export function KMark() {
  const [hover, setHover] = useState<number | null>(null);
  const project = hover === null ? undefined : bySlot.get(hover);
  const leave = () => setHover(null);

  return (
    <div className="k" onMouseLeave={leave}>
      <div className="k-grid">
        {CELLS.map((slot, i) => {
          if (slot < 0) return <span key={i} />;
          const p = bySlot.get(slot);
          const style = { "--dot": colorOf(slot) } as CSSProperties;
          return p ? (
            <a
              key={i}
              href={p.links[0].href}
              className="k-dot"
              style={style}
              aria-label={p.name}
              onMouseEnter={() => setHover(slot)}
              onFocus={() => setHover(slot)}
              onBlur={leave}
            />
          ) : (
            <span key={i} className="k-dot free" style={style} onMouseEnter={() => setHover(slot)} />
          );
        })}
      </div>

      {hover !== null && (
        // The same text is in the project cards below, so screen readers skip this copy.
        <div className="k-pop" aria-hidden="true" style={{ "--y": `${rowOf(hover) * STEP - 12}px` } as CSSProperties}>
          {project ? (
            <>
              <div className="k-pop-head">
                <ProjectLogo id={project.id} color={colorOf(project.slot)} size={44} />
                <strong>{project.name}</strong>
              </div>
              <p>{project.description}</p>
            </>
          ) : (
            <>
              <div className="k-pop-head">
                <span className="ring" style={{ "--dot": colorOf(hover) } as CSSProperties} />
                <strong>Free dot</strong>
              </div>
              <p>
                The next project takes this colour. <code>{colorOf(hover)}</code>
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
