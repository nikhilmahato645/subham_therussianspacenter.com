import Home from "./home/Home";
import { HOME_FAQS } from "./home/data";
import { PRICE_LIST, SERVICES, CORE_SERVICES } from "./lib/services";
import { BUSINESS_ID, SITE_URL, WEBSITE_LD, faqLd, jsonLd, pageMetadata, webPageLd } from "./lib/site";

// Target searches: russian spa in mahipalpur · spa in mahipalpur · best russian spa in mahipalpur ·
// russian spa in aerocity · body massage in mahipalpur · best body massage in mahipalpur
// Not targeted here (owned by /spa-in-aerocity/, to avoid cannibalisation): spa in aerocity ·
// body massage in aerocity · spa near delhi airport.
const TITLE = "Best Russian Spa in Mahipalpur & Aerocity | Body Massage";
const DESCRIPTION =
  "Best Russian spa in Mahipalpur & Aerocity: full body massage, Russian massage and couple spa in private rooms near IGI Airport. Certified therapists, open 24x7.";

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/",
  ogTitle: "The Russian Spa Center — Best Russian Spa & Body Massage in Mahipalpur",
  ogDescription:
    "Russian spa and body massage in Mahipalpur and Aerocity, near IGI Airport. Private rooms, certified therapists, open 24 hours.",
  keywords: [
    "russian spa in mahipalpur",
    "spa in mahipalpur",
    "best russian spa in mahipalpur",
    "russian spa in aerocity",
    "body massage in mahipalpur",
    "best body massage in mahipalpur",
  ],
});

/** The treatment menu as an OfferCatalog on the business entity. */
const priced = new Map(PRICE_LIST.map((p) => [p.name, p.price]));
const CATALOG_LD = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  "@id": `${SITE_URL}/#menu`,
  name: "The Russian Spa Center treatment menu",
  provider: { "@id": BUSINESS_ID },
  itemListElement: [...CORE_SERVICES, "hotel-home" as const].map((id) => {
    const s = SERVICES[id];
    const price = priced.get(s.name);
    return {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name, description: s.desc },
      ...(price ? { price: String(price), priceCurrency: "INR" } : {}),
    };
  }),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            WEBSITE_LD,
            webPageLd({ path: "/", name: TITLE, description: DESCRIPTION }),
            CATALOG_LD,
            faqLd(HOME_FAQS)
          
          ),
        }}
      />
      <Home />
    </>
  );
}
