import Home from "./home/Home";
import { HOME_FAQS } from "./home/data";
import { PRICE_LIST, SERVICES, CORE_SERVICES } from "./lib/services";
import { BUSINESS_ID, SITE_URL, WEBSITE_LD, faqLd, jsonLd, pageMetadata, webPageLd } from "./lib/site";

const TITLE = "The Russian Spa Center | Best Russian Spa & Body Massage in Delhi 24x7";
const DESCRIPTION =
  "The Russian Spa Center, New Delhi — Russian spa, full body massage, couple spa and hotel & home spa near IGI Airport. Private rooms, certified therapists. Open 24x7.";

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/",
  ogTitle: "The Russian Spa Center — Russian Spa & Body Massage near Delhi Airport",
  ogDescription:
    "Private day spa in Aerocity, New Delhi. Full body, Russian, Swedish, Thai, deep tissue and couple massage. Open 24 hours, 10 minutes from IGI Airport.",
  keywords: [
    "spa in aerocity",
    "russian spa in aerocity",
    "best spa in aerocity",
    "spa in aerocity delhi",
    "body massage in aerocity",
    "luxury spa in aerocity",
    "spa near delhi airport",
    "russian spa in delhi",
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
