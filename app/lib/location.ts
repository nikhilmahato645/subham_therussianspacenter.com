import type { IconKey } from "../components/Icon";
import { PRICE_LIST, SERVICES, type ServiceId } from "./services";
import { BUSINESS_ID, SITE_URL, breadcrumbLd, faqLd, plain, webPageLd, type Faq } from "./site";

/**
 * Everything one location page says. The page component is a shell; every
 * word comes from here, so five pages sharing one layout still ship five
 * different texts. Near-duplicate location pages compete with each other
 * (keyword cannibalisation) instead of ranking — keep each file's copy unique.
 *
 * Paragraph strings may contain `[label](/path/)` links, rendered as anchors.
 * Links inside prose are the internal links search engines weight most.
 */
export type LocationContent = {
  /** URL path with trailing slash. */
  path: string;
  areaName: string;
  breadcrumb: string;

  seo: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    keywords: string[];
  };

  hero: {
    eyebrow: string;
    /** H1 before and after the highlighted keyword. `h1Tail` is rendered as-is — include its leading space or comma. */
    h1Lead: string;
    h1Highlight: string;
    h1Tail?: string;
    lead: string[];
    image: string;
    imageAlt: string;
    facts: { value: string; label: string }[];
  };

  /**
   * Answer-first block (AEO): the page's main question answered in 40–60
   * words, the length search and AI answer boxes lift verbatim.
   */
  quickAnswer: { q: string; a: string };

  intro: { eyebrow: string; title: string; paras: string[] };

  /** "Body massage in <area>" section — the commercial keyword cluster. */
  bodyMassage: {
    eyebrow: string;
    title: string;
    paras: string[];
    points: { title: string; text: string }[];
  };

  /** "Russian spa in <area>" section. */
  russianSpa: { eyebrow: string; title: string; paras: string[]; image: string; imageAlt: string };

  treatmentsTitle: string;
  treatmentsIntro: string;
  /** Area-specific angle on shared services. */
  treatments: { id: ServiceId; note: string }[];

  highlightsTitle: string;
  highlights: { icon: IconKey; title: string; desc: string }[];

  /** `rows` may be empty when no travel time is verified: the table is then not rendered. Never guess a time. */
  nearby: { title: string; intro: string; rows: { place: string; time: string; note: string }[] };

  gettingHere: { icon: IconKey; title: string; desc: string }[];

  guide: {
    eyebrow: string;
    title: string;
    standfirst: string;
    sections: { heading: string; paras: string[] }[];
    takeaways: string[];
  };

  faqs: Faq[];

  /** Approximate centre of the area, for `areaServed`. */
  geo: { lat: number; lng: number };
  areaServedName: string;
  containedIn: string;
};

export type AreaLink = { path: string; label: string; meta: string; teaser: string; image: string };

/**
 * Every location page. Each page links to every other one, so the five form
 * a complete mesh and none is more than one click from any other. A new
 * location page must be added here or it will be orphaned.
 */
export const AREA_INDEX: AreaLink[] = [
  {
    path: "/spa-in-aerocity/",
    label: "Spa in Aerocity",
    meta: "Our spa · Asset 6, Aerocity",
    teaser: "The spa itself — five minutes from every Aerocity hotel, open through the night.",
    image: "luxury-spa-suite-aerocity",
  },
  {
    path: "/spa-in-dwarka/",
    label: "Spa in Dwarka",
    meta: "2 metro stops · 15–20 min",
    teaser: "Sector 21 to our door in two Airport Express stops, plus home spa across the sectors.",
    image: "thai-massage-delhi",
  },
  {
    path: "/spa-in-delhi/",
    label: "Spa in Delhi",
    meta: "Serving all of New Delhi",
    teaser: "How to choose a genuine spa in Delhi, and what a fair massage session should include.",
    image: "spa-treatment-room-delhi",
  },
  {
    path: "/spa-in-gurgaon/",
    label: "Spa in Gurgaon",
    meta: "20–25 min via NH-48",
    teaser: "Open when Gurugram closes — recovery massage for desk-bound and gym-trained bodies.",
    image: "body-massage-for-men",
  },
  {
    path: "/spa-in-rohini/",
    label: "Spa in Rohini",
    meta: "Spa visits · home visits on request",
    teaser: "Russian and full body massage for Rohini, with published prices and an honest answer on home visits.",
    image: "spa-lounge-robe",
  },
  {
    path: "/spa-in-noida/",
    label: "Spa in Noida",
    meta: "Near IGI Airport · home visits on request",
    teaser: "For Noida: a 24-hour Delhi spa near IGI Airport, easy to pair with a flight.",
    image: "hero-relaxing-spa-delhi",
  },
  {
    path: "/spa-in-saket/",
    label: "Spa in Saket",
    meta: "South Delhi · couple massage",
    teaser: "A first-timer's guide for Saket, plus couple massage in a private double room.",
    image: "spa-lounge-friends",
  },
  {
    path: "/spa-in-lajpat-nagar/",
    label: "Spa in Lajpat Nagar",
    meta: "Spa visits · home visits on request",
    teaser: "What happens at a first professional massage, what it costs, and the first-visit offer.",
    image: "banner-russian-massage-therapist",
  },
  {
    path: "/spa-in-karol-bagh/",
    label: "Spa in Karol Bagh",
    meta: "Open 24 hours · no night surcharge",
    teaser: "Deep tissue and Russian massage after a long working day, at the same rate at any hour.",
    image: "choose-tired-legs",
  },
  {
    path: "/spa-in-vasant-kunj/",
    label: "Spa in Vasant Kunj",
    meta: "Couple massage · private double room",
    teaser: "Two therapists, one private room: planning a couple massage for an anniversary or a day off.",
    image: "couple-massage-aerocity",
  },
  {
    path: "/spa-in-rajouri-garden/",
    label: "Spa in Rajouri Garden",
    meta: "Spa visits · home visits on request",
    teaser: "Russian and deep tissue massage for tight, tired muscles, with honest aftercare advice.",
    image: "hot-stones-candles",
  },
];

export const relatedAreas = (path: string) => AREA_INDEX.filter((a) => a.path !== path);

/**
 * Structured data for a location page. It never invents a second business at
 * the area's address — there is one premises, in Aerocity. The area is
 * modelled as `areaServed` of a Service the real business provides. Fake
 * branch addresses are the quickest way to lose a Google Business listing.
 */
export function locationLd(c: LocationContent) {
  const url = `${SITE_URL}${c.path}`;
  const priced = new Map(PRICE_LIST.map((p) => [p.name, p.price]));

  return [
    webPageLd({ path: c.path, name: c.seo.title, description: c.seo.description }),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: `Spa & Body Massage in ${c.areaName}`,
      serviceType: "Spa and massage therapy",
      url,
      description: plain(c.quickAnswer.a),
      provider: { "@id": BUSINESS_ID },
      areaServed: {
        "@type": "Place",
        name: c.areaServedName,
        geo: { "@type": "GeoCoordinates", latitude: c.geo.lat, longitude: c.geo.lng },
        containedInPlace: { "@type": "City", name: c.containedIn },
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `Massage & spa treatments for ${c.areaName}`,
        itemListElement: c.treatments.map(({ id }) => {
          const s = SERVICES[id];
          const price = priced.get(s.name);
          return {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.name, description: s.desc },
            ...(price ? { price: String(price), priceCurrency: "INR" } : {}),
            availability: "https://schema.org/InStock",
          };
        }),
      },
    },
    faqLd(c.faqs),
    breadcrumbLd([{ name: c.breadcrumb, path: c.path }]),
  ];
}
