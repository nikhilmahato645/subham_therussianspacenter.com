import { ArrowUpRight, Quote } from "lucide-react";
import { REVIEWS } from "../lib/services";
import { GOOGLE_MAPS_URL, GOOGLE_REVIEW_COUNT } from "../lib/site";

/** Real Google reviews. No rating markup — see note in lib/site.ts. */
export default function Reviews({ limit = 6 }: { limit?: number }) {
  return (
    <>
      <div className="reviews">
        {REVIEWS.slice(0, limit).map((r) => (
          <figure key={r.author} className="review">
            <Quote size={22} aria-hidden="true" className="review__q" />
            <blockquote>{r.text}</blockquote>
            <figcaption>
              <span className="review__avatar" aria-hidden="true">
                {r.author.charAt(0)}
              </span>
              <span>
                <strong>{r.author}</strong>
                <small>Google review</small>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="reviews__more">
        <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer">
          Read all {GOOGLE_REVIEW_COUNT} reviews on Google <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </p>
    </>
  );
}
