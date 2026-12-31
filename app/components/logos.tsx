import { CELLS, colorOf } from "~/lib/projects";

/** The kipit labs logo: the K, every dot filled. */
export function LabLogo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" aria-hidden="true">
      <rect x="1" y="1" width="24" height="24" rx="5" fill="#26262c" />
      {CELLS.map((slot, i) =>
        slot < 0 ? null : <circle key={i} cx={7 + (i % 4) * 4} cy={5 + Math.floor(i / 4) * 4} r="1.6" fill={colorOf(slot)} />,
      )}
    </svg>
  );
}

/** Each project's own logo, drawn in its slot's colour; a project without one gets a plain tile with its dot. */
export function ProjectLogo({ id, color, size = 56 }: { id: string; color: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" aria-hidden="true" className="project-logo">
      {LOGOS[id] ?? (
        <>
          <rect x="1" y="1" width="24" height="24" rx="5" fill="#222228" />
          <circle cx="13" cy="13" r="3.5" fill={color} />
        </>
      )}
    </svg>
  );
}

const LOGOS: Record<string, React.ReactNode> = {
  kipitiny: (
    <>
      <rect x="1" y="1" width="24" height="24" rx="5" fill="#0f1e3a" />
      <rect x="6" y="15" width="5" height="5" rx="1" fill="#f5c518" />
    </>
  ),
  kipitrek: (
    <>
      <rect x="1" y="1" width="24" height="24" rx="5" fill="#1a2b22" />
      <path d="M9 20 12.7 12.4 16.4 20Z" fill="#ff6b4a" stroke="#ff6b4a" strokeWidth="1" strokeLinejoin="round" opacity=".4" />
      <path d="M5.5 20 9 14.6 12.5 20Z" fill="#ff6b4a" stroke="#ff6b4a" strokeWidth="1" strokeLinejoin="round" />
    </>
  ),
  // The app icon from kipitfit's web/public/icon.svg: a barbell.
  kipitfit: (
    <>
      <rect x="1" y="1" width="24" height="24" rx="5" fill="#2a1a2e" />
      <g fill="#3dd6b0">
        <rect x="4.2" y="15.9" width="1.4" height="3.2" rx="0.5" />
        <rect x="5.6" y="14" width="2.2" height="7" rx="0.7" />
        <rect x="7.8" y="16.85" width="4.4" height="1.3" />
        <rect x="12.2" y="14" width="2.2" height="7" rx="0.7" />
        <rect x="14.4" y="15.9" width="1.4" height="3.2" rx="0.5" />
      </g>
    </>
  ),
  // The app icon from kipitchat's web/public/icon.svg: a speech bubble.
  kipitchat: (
    <>
      <rect x="1" y="1" width="24" height="24" rx="5" fill="#2e2114" />
      <g transform="translate(4.6 12.9) scale(.55) translate(-5 -6.5)">
        <path
          d="M8 6.5h10a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3h-6.5l-4 3.5v-3.6A3 3 0 0 1 5 14.5v-5a3 3 0 0 1 3-3Z"
          fill="#ff9f1c"
        />
        <g fill="#2e2114">
          <circle cx="9.5" cy="12" r="1.25" />
          <circle cx="13" cy="12" r="1.25" />
          <circle cx="16.5" cy="12" r="1.25" />
        </g>
      </g>
    </>
  ),
  // The app icon from kipitshare's web/public/icon.svg: a download arrow into a tray.
  kipitshare: (
    <>
      <rect x="1" y="1" width="24" height="24" rx="5" fill="#0c2533" />
      <g
        transform="translate(4.6 12.9) scale(.55) translate(-5 -6.5)"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M13 4v10" />
        <path d="m8.5 9.5 4.5 4.5 4.5-4.5" />
        <path d="M5 16v2.5A1.5 1.5 0 0 0 6.5 20h13a1.5 1.5 0 0 0 1.5-1.5V16" />
      </g>
    </>
  ),
  // The app icon from kipitspend's web/public/icon.svg: income up, spending down (dimmer).
  kipitspend: (
    <>
      <rect x="1" y="1" width="24" height="24" rx="5" fill="#1c2410" />
      <g fill="none" stroke="#a3e635" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7.5 20.5v-6.5M5.3 16.2l2.2-2.2 2.2 2.2" />
        <path d="M12.5 14v6.5M10.3 18.3l2.2 2.2 2.2-2.2" stroke="#5f8a22" />
      </g>
    </>
  ),
  // The app icon from kipitdocs's web/public/icon.svg: a page.
  kipitdocs: (
    <>
      <rect x="1" y="1" width="24" height="24" rx="5" fill="#141a3a" />
      <g fill="none" stroke="#7d91ff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 11H6.7a1.2 1.2 0 0 0-1.2 1.2v7.1a1.2 1.2 0 0 0 1.2 1.2h5.4a1.2 1.2 0 0 0 1.2-1.2v-5zM10 11v3.3h3.3" />
        <path d="M8 17.4h2.8" stroke="#4f6bff" />
      </g>
    </>
  ),
  // The app icon from kipitogether's web/public/icon.svg: a calendar with one day marked.
  kipitogether: (
    <>
      <rect x="1" y="1" width="24" height="24" rx="5" fill="#26262b" />
      <g fill="none" stroke="#e5e5ea" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5.5" y="10.5" width="10" height="10" rx="1.6" />
        <path d="M8.3 9v3M12.7 9v3" />
      </g>
      <circle cx="12.4" cy="17.2" r="1.4" fill="#e5e5ea" />
    </>
  ),
  kipitidy: (
    <>
      <rect x="1" y="1" width="24" height="24" rx="5" fill="#1a1530" />
      <rect x="6" y="11.9" width="3.6" height="3.6" rx=".8" fill="#8b5cf6" />
      <rect x="10.5" y="11.9" width="3.6" height="3.6" rx=".8" fill="#8b5cf6" opacity=".4" />
      <rect x="6" y="16.4" width="3.6" height="3.6" rx=".8" fill="#8b5cf6" />
      <rect x="10.5" y="16.4" width="3.6" height="3.6" rx=".8" fill="#8b5cf6" />
    </>
  ),
  // kipitid's logo.svg: an account in front, a friend behind.
  kipitid: (
    <>
      <rect x="1" y="1" width="24" height="24" rx="5" fill="#2e1526" />
      <g fill="#ff4fa3" opacity=".4">
        <circle cx="12.35" cy="12.8" r="1.61" />
        <path d="M9.69 18.12a2.66 2.66 0 0 1 5.32 0Z" />
      </g>
      <g fill="#ff4fa3">
        <circle cx="8.15" cy="14.62" r="1.89" />
        <path d="M5 20.5a3.15 3.15 0 0 1 6.3 0Z" />
      </g>
    </>
  ),
};
