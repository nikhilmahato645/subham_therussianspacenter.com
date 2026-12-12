import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, MessageCircle } from "lucide-react";
import AreaGrid from "./components/AreaGrid";
import { AREA_INDEX } from "./lib/location";
import { WHATSAPP_URL } from "./lib/site";

export const metadata: Metadata = {
  title: { absolute: "Page not found | The Russian Spa Center" },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <section className="hero page-hero">
        <div className="container">
          <p className="hero__pill page-hero__pill">Error 404</p>
          <h1>
            This page has moved — <span className="hl">your massage hasn&apos;t</span>
          </h1>
          <p className="hero__lead">
            The page you were looking for is no longer here. Our spa in Aerocity is still open 24 hours — start from the
            home page or pick your area below.
          </p>
          <div className="hero__actions">
            <Link href="/" className="btn btn--primary btn--lg">
              Go to home page <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn--outline-light btn--lg">
              <MessageCircle size={18} aria-hidden="true" /> Book on WhatsApp
            </a>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <AreaGrid areas={AREA_INDEX} />
        </div>
      </section>
    </>
  );
}
