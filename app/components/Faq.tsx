import { Plus } from "lucide-react";
import RichText from "./RichText";
import type { Faq as FaqItem } from "../lib/site";

/**
 * Native <details> accordion: no JavaScript, keyboard accessible, and the
 * answers are in the HTML for crawlers and AI answer engines even when closed.
 * The FAQPage JSON-LD is emitted by the page from the same array.
 */
export default function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="faq">
      {items.map((f, i) => (
        <details key={f.q} className="faq__item" open={i === 0}>
          <summary>
            <h3>{f.q}</h3>
            <Plus size={20} aria-hidden="true" />
          </summary>
          <p>
            <RichText text={f.a} />
          </p>
        </details>
      ))}
    </div>
  );
}
