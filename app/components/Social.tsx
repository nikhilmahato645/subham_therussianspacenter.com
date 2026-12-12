import { SOCIAL } from "../lib/site";

/** Brand marks as inline SVG (Lucide no longer ships brand icons). */
const PATHS: Record<keyof typeof SOCIAL, { label: string; d: string }> = {
  facebook: {
    label: "Facebook",
    d: "M13.5 21v-7.5h2.5l.4-3H13.5V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z",
  },
  x: {
    label: "X (Twitter)",
    d: "M17.8 3.5h3l-6.6 7.5 7.8 9.5h-6.1l-4.8-5.9-5.5 5.9H2.6l7-7.9L2.1 3.5h6.2l4.3 5.4 5.2-5.4zm-1 15.3h1.7L7.3 5.1H5.5l11.3 13.7z",
  },
  youtube: {
    label: "YouTube",
    d: "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z",
  },
  linkedin: {
    label: "LinkedIn",
    d: "M6.9 8.8H3.6V20h3.3V8.8zM5.2 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 13.6c0-3-1.6-5-4.4-5-1.5 0-2.5.8-2.9 1.6V8.8H9.9V20h3.3v-5.6c0-1.5.3-2.9 2.1-2.9 1.8 0 1.8 1.7 1.8 3V20h3.3v-6.4z",
  },
};

export default function Social() {
  return (
    <div className="social">
      {(Object.keys(SOCIAL) as (keyof typeof SOCIAL)[]).map((k) => (
        <a key={k} href={SOCIAL[k]} target="_blank" rel="noopener noreferrer me" aria-label={PATHS[k].label}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path fill="currentColor" d={PATHS[k].d} />
          </svg>
        </a>
      ))}
    </div>
  );
}
