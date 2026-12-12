import Link from "next/link";

/** Plain wordmark: one bold italic word, no icon. */
export default function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link href="/" className={`logo logo--${tone}`} aria-label="therussianspacenter — The Russian Spa Center home">
      therussianspacenter
    </Link>
  );
}
