import type { Metadata } from "next";

/**
 * Single source of truth for business facts (NAP: name, address, phone).
 * Every page, `tel:` link, WhatsApp link and JSON-LD block reads from here, so
 * the name/address/phone Google sees is identical everywhere — consistency of
 * NAP is one of the strongest local-ranking signals.
 */

/** Live domain. No trailing slash; `trailingSlash: true` means paths end in "/". */
export const SITE_URL = "https://therussianspacenter.com";
export const SITE_HOST = "therussianspacenter.com";

export const BUSINESS_NAME = "The Russian Spa Center";
export const TAGLINE = "Russian Spa & Body Massage in Aerocity, New Delhi";

/** Primary line — also the WhatsApp number used by the old site's chat widget. */
export const PHONE_DISPLAY = "+91 95995 47138";
export const PHONE_E164 = "+919599547138";
export const PHONE_DIGITS = "919599547138";

/** Second line shown in the old site's footer. */
export const PHONE_2_DISPLAY = "+91 95995 47192";
export const PHONE_2_E164 = "+919599547192";

export const EMAIL = "info@therussianspacenter.com";

export const ADDRESS = {
  street: "Block-Asset No. 6, Northern Access Road, Aerocity",
  locality: "New Delhi",
  region: "Delhi",
  postalCode: "110037",
  country: "IN",
  /** The old schema had latitude 8.55 (missing the leading 2) — corrected here. */
  lat: 28.5515766,
  lng: 77.1180454,
} as const;

export const ADDRESS_ONE_LINE = `${ADDRESS.street}, ${ADDRESS.locality}, ${ADDRESS.region} ${ADDRESS.postalCode}`;

/** Short form for running copy: "Block-Asset No. 6, Aerocity". */
export const ADDRESS_SHORT = ADDRESS.street.replace(", Northern Access Road", "");

export const HOURS_LABEL = "Open 24 hours · 7 days a week";

/** Google Business Profile place ID, taken from the old site's review widget. */
export const GOOGLE_PLACE_ID = "ChIJb_raUGIdDTkRcsXa-TBRmwQ";
export const GOOGLE_MAPS_URL = `https://www.google.com/maps/place/?q=place_id:${GOOGLE_PLACE_ID}`;
export const GOOGLE_REVIEW_URL = `https://search.google.com/local/writereview?placeid=${GOOGLE_PLACE_ID}`;
export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${ADDRESS.lat},${ADDRESS.lng}&destination_place_id=${GOOGLE_PLACE_ID}`;
export const MAP_EMBED_URL = `https://www.google.com/maps?q=${ADDRESS.lat},${ADDRESS.lng}&z=16&output=embed`;

export const SOCIAL = {
  facebook: "https://www.facebook.com/share/1DLgaKvNDP/",
  x: "https://x.com/spainaerocity",
  youtube: "https://www.youtube.com/@spainaerocity",
  linkedin: "https://www.linkedin.com/in/spa-in-aerocity-3a5519358",
} as const;

/**
 * Figures from the old site's counters. They are the business's own claims —
 * keep them true; inflated numbers are what reviewers and competitors report.
 */
export const STATS = [
  { value: "10+", label: "Years of experience" },
  { value: "24+", label: "Outlets across Delhi NCR" },
  { value: "45+", label: "Massages & treatments" },
  { value: "4,000+", label: "Happy guests" },
] as const;

export const GOOGLE_REVIEW_COUNT = "66+";

/** Pre-filled WhatsApp deep link. */
export const waLink = (message: string) =>
  `https://wa.me/${PHONE_DIGITS}?text=${encodeURIComponent(message)}`;

export const WHATSAPP_URL = waLink("Hi The Russian Spa Center, I would like to book a spa session. Please share availability.");

export const AREAS_SERVED = [
  "Aerocity",
  "Mahipalpur",
  "IGI Airport",
  "Dwarka",
  "Vasant Kunj",
  "Vasant Vihar",
  "Palam",
  "Chanakyapuri",
  "Connaught Place",
  "South Delhi",
  "New Delhi",
  "Gurgaon",
];

/* ===========================================================================
   SEO helpers
   ========================================================================= */

export const OG_IMAGE = {
  url: `${SITE_URL}/og-image.jpg`,
  width: 1200,
  height: 630,
};

type PageMetaInput = {
  title: string;
  description: string;
  /** Path with leading and trailing slash, e.g. "/spa-in-aerocity/". */
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImageAlt?: string;
  keywords?: string[];
};

/**
 * Builds the full metadata object for a page: canonical, Open Graph, Twitter
 * card and robots — so no page can ship without a canonical by accident.
 */
export function pageMetadata(input: PageMetaInput): Metadata {
  const url = `${SITE_URL}${input.path}`;
  const ogTitle = input.ogTitle ?? input.title;
  const ogDescription = input.ogDescription ?? input.description;
  return {
    title: { absolute: input.title },
    description: input.description,
    keywords: input.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url,
      siteName: BUSINESS_NAME,
      locale: "en_IN",
      type: "website",
      images: [{ ...OG_IMAGE, alt: input.ogImageAlt ?? `${BUSINESS_NAME} — ${TAGLINE}` }],
    },
    twitter: {
      card: "summary_large_image",
      site: "@spainaerocity",
      title: ogTitle,
      description: ogDescription,
      images: [OG_IMAGE.url],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

/* ===========================================================================
   Structured data (JSON-LD)
   ========================================================================= */

export const BUSINESS_ID = `${SITE_URL}/#business`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/**
 * The premises. `DaySpa` is the most specific schema.org type for this
 * business. Emitted once from the root layout; every other node points at it
 * by `@id`, so search engines resolve the whole site to one entity.
 *
 * No `aggregateRating`: Google treats ratings a business marks up about itself
 * as self-serving and ignores (or penalises) them. Reviews stay on the Google
 * Business Profile, which is where Google reads them from.
 */
export const LOCAL_BUSINESS_LD = {
  "@context": "https://schema.org",
  "@type": "DaySpa",
  "@id": BUSINESS_ID,
  name: BUSINESS_NAME,
  alternateName: ["therussianspacenter"],
  description:
    "The Russian Spa Center is a day spa near IGI Airport, New Delhi offering full body massage, Russian massage, Swedish, deep tissue, Thai, aromatherapy, hot stone and couple massage, with hotel and home spa service. Open 24 hours.",
  url: `${SITE_URL}/`,
  image: [OG_IMAGE.url],
  logo: `${SITE_URL}/icon-512.png`,
  telephone: PHONE_E164,
  email: EMAIL,
  priceRange: "₹₹₹",
  currenciesAccepted: "INR",
  paymentAccepted: "Cash, Credit Card, Debit Card, UPI",
  address: {
    "@type": "PostalAddress",
    streetAddress: ADDRESS.street,
    addressLocality: ADDRESS.locality,
    addressRegion: ADDRESS.region,
    postalCode: ADDRESS.postalCode,
    addressCountry: ADDRESS.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: ADDRESS.lat, longitude: ADDRESS.lng },
  hasMap: GOOGLE_MAPS_URL,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: PHONE_E164,
      contactType: "reservations",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
    {
      "@type": "ContactPoint",
      telephone: PHONE_2_E164,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
  ],
  areaServed: AREAS_SERVED.map((name) => ({ "@type": "Place", name })),
  sameAs: Object.values(SOCIAL),
};

export const WEBSITE_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: BUSINESS_NAME,
  inLanguage: "en-IN",
  publisher: { "@id": BUSINESS_ID },
};

export type Crumb = { name: string; path: string };

export function breadcrumbLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path}`,
    })),
  };
}

export type Faq = { q: string; a: string };

/** Strips the `[label](/path/)` link syntax used in copy, for plain-text schema. */
export const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

export function faqLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
    })),
  };
}

export function webPageLd(opts: { type?: string; path: string; name: string; description: string }) {
  const url = `${SITE_URL}${opts.path}`;
  return {
    "@context": "https://schema.org",
    "@type": opts.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: opts.name,
    description: opts.description,
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": BUSINESS_ID },
  };
}

/**
 * Serialises JSON-LD for a `<script type="application/ld+json">`. `<` is
 * escaped so no string in the data can close the script tag.
 */
export const jsonLd = (...nodes: unknown[]) =>
  JSON.stringify(nodes.length === 1 ? nodes[0] : nodes).replace(/</g, "\\u003c");
