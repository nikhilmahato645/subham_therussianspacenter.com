import Link from "next/link";
import { ChevronRight } from "lucide-react";

/** Visible breadcrumb; the matching BreadcrumbList JSON-LD is emitted by each page. */
export default function Breadcrumb({ items }: { items: { name: string; path?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      <ol>
        <li>
          <Link href="/">Home</Link>
        </li>
        {items.map((c) => (
          <li key={c.name}>
            <ChevronRight size={14} aria-hidden="true" />
            {c.path ? <Link href={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
