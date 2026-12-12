import Link from "next/link";

/**
 * Renders `[label](/path/)` inside copy as a link. Links only — no other
 * markdown — so data files stay plain text.
 */
const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

export default function RichText({ text }: { text: string }) {
  const nodes: React.ReactNode[] = [];
  let cursor = 0;
  for (const m of text.matchAll(LINK)) {
    const start = m.index ?? 0;
    if (start > cursor) nodes.push(text.slice(cursor, start));
    const href = m[2];
    nodes.push(
      href.startsWith("/") ? (
        <Link key={`${href}-${start}`} href={href}>
          {m[1]}
        </Link>
      ) : (
        <a key={`${href}-${start}`} href={href} target="_blank" rel="noopener noreferrer">
          {m[1]}
        </a>
      )
    );
    cursor = start + m[0].length;
  }
  if (cursor < text.length) nodes.push(text.slice(cursor));
  return <>{nodes}</>;
}
