/**
 * Therapist profiles. All content lives in therapists.json — edit that file to
 * change names, ages, rates, photos or copy. Everything else (URL slug, page
 * title, meta description, FAQs, JSON-LD) is derived here from that data, so
 * a profile can never ship without its SEO fields.
 *
 * Optional overrides per therapist in the JSON: "slug", "seoTitle",
 * "seoDescription", "faqs" ([{ "q": "...", "a": "..." }]).
 *
 * Server-only: reads /public at build time to check each photo exists.
 */
import fs from "node:fs";
import path from "node:path";
import DATA from "./therapists.json";
import {
  ADDRESS,
  BUSINESS_ID,
  BUSINESS_NAME,
  PHONE_DISPLAY,
  SITE_URL,
  breadcrumbLd,
  faqLd,
  webPageLd,
  type Faq,
} from "./site";

type Session = { minutes: number; price: number };

type TherapistJson = {
  name: string;
  age: number;
  experienceYears: number;
  role: string;
  image: string;
  ratePerHour: number;
  longerSessions?: Session[];
  expertise: string[];
  languages: string[];
  shortDescription: string;
  description: string[];
  slug?: string;
  seoTitle?: string;
  seoDescription?: string;
  faqs?: Faq[];
};

export type Therapist = TherapistJson & {
  slug: string;
  path: string;
  /** `image` if that file exists in /public, otherwise the shared fallback photo. */
  photo: string;
  /** Every session length with its price, 60 minutes first. */
  sessions: Session[];
  seoTitle: string;
  seoDescription: string;
  faqs: Faq[];
};

export const THERAPISTS_PATH = "/therapists/";

/** Used for any therapist whose own photo has not been uploaded yet. */
const FALLBACK_PHOTO = "/therapist/image1.webp";

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const formatRate = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const formatMinutes = (m: number) => (m % 60 === 0 ? `${m / 60} hour${m > 60 ? "s" : ""}` : `${m} minutes`);

/** Joins ["a", "b", "c"] as "a, b & c". */
const list = (items: string[]) => items.join(", ").replace(/, ([^,]*)$/, " & $1");

/** Trims to a whole word under `max` characters, for meta descriptions. */
const clip = (text: string, max = 158) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
};

const publicFileExists = (url: string) => fs.existsSync(path.join(process.cwd(), "public", url));

function defaultFaqs(t: TherapistJson, sessions: Session[]): Faq[] {
  const [e1] = t.expertise;
  const prices = sessions.map((s) => `${formatRate(s.price)} for ${formatMinutes(s.minutes)}`);
  return [
    {
      q: `How much does a ${e1} with ${t.name} cost?`,
      a: `A 60-minute ${e1} with ${t.name} costs ${formatRate(t.ratePerHour)}. ${
        sessions.length > 1 ? `Longer sessions: ${list(prices.slice(1))}. ` : ""
      }The price is confirmed before your session starts and there is no night surcharge — see the full [price list](/#pricing).`,
    },
    {
      q: `How much experience does ${t.name} have?`,
      a: `${t.name} has ${t.experienceYears}+ years of professional spa experience and works as a ${t.role} at ${BUSINESS_NAME}.`,
    },
    {
      q: `Which massages does ${t.name} specialise in?`,
      a: `${t.name} specialises in ${list(t.expertise)}.`,
    },
    {
      q: `Which languages does ${t.name} speak?`,
      a: `${t.name} speaks ${list(t.languages)}.`,
    },
    {
      q: `Can I book ${t.name} for a hotel or home visit?`,
      a: `Yes. ${t.name} is available at our [spa in Aerocity](/spa-in-aerocity/) and for hotel and home visits in Aerocity, [Mahipalpur](/spa-in-mahipalpur/), [Dwarka](/spa-in-dwarka/), [Delhi](/spa-in-delhi/) and [Gurgaon](/spa-in-gurgaon/). Message us on WhatsApp to check availability.`,
    },
    {
      q: `How do I book a session with ${t.name}?`,
      a: `Message us on WhatsApp or call ${PHONE_DISPLAY}. We are open 24 hours, 7 days a week, and confirm ${t.name}'s slot and price before you arrive.`,
    },
  ];
}

function build(t: TherapistJson): Therapist {
  const [e1, e2, e3] = t.expertise;
  // e.g. "name1-russian-massage-in-aerocity" — the name plus the search phrase people type.
  const slug = slugify(t.slug ?? `${t.name} ${e1} in aerocity`);
  const rate = formatRate(t.ratePerHour);
  const sessions = [{ minutes: 60, price: t.ratePerHour }, ...(t.longerSessions ?? [])];
  return {
    ...t,
    slug,
    path: `${THERAPISTS_PATH}${slug}/`,
    photo: publicFileExists(t.image) ? t.image : FALLBACK_PHOTO,
    sessions,
    seoTitle: t.seoTitle ?? `${t.name} – ${e1} in Aerocity, Delhi | ${rate}/hr`,
    seoDescription:
      t.seoDescription ??
      clip(
        `Book ${t.name} for ${e1} in Aerocity at ${rate}/hour. ${t.experienceYears}+ yrs ${t.role}, expert in ${list(
          [e2, e3].filter(Boolean)
        )}. Private rooms, open 24 hours, near IGI Airport.`
      ),
    faqs: t.faqs ?? defaultFaqs(t, sessions),
  };
}

export const THERAPISTS: Therapist[] = (DATA as TherapistJson[]).map(build);

// Two profiles must never resolve to the same URL.
{
  const seen = new Set<string>();
  for (const t of THERAPISTS) {
    if (seen.has(t.slug)) throw new Error(`Duplicate therapist slug "${t.slug}" in therapists.json`);
    seen.add(t.slug);
  }
}

export const getTherapist = (slug: string) => THERAPISTS.find((t) => t.slug === slug);

/** A few other profiles to link from a profile page (internal links for SEO). */
export function otherTherapists(slug: string, count = 4) {
  const i = THERAPISTS.findIndex((t) => t.slug === slug);
  return Array.from({ length: Math.min(count, THERAPISTS.length - 1) }, (_, k) => THERAPISTS[(i + 1 + k) % THERAPISTS.length]);
}

const abs = (p: string) => `${SITE_URL}${p}`;

const POSTAL_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: ADDRESS.street,
  addressLocality: ADDRESS.locality,
  addressRegion: ADDRESS.region,
  postalCode: ADDRESS.postalCode,
  addressCountry: ADDRESS.country,
};

/**
 * JSON-LD for a profile: ProfilePage → Person, the bookable Service with one
 * Offer per session length, FAQPage and breadcrumbs.
 */
export function therapistLd(t: Therapist) {
  const url = abs(t.path);
  const personId = `${url}#person`;
  const image = {
    "@type": "ImageObject",
    url: abs(t.photo),
    width: 600,
    height: 800,
    caption: `${t.name}, ${t.role} at ${BUSINESS_NAME}`,
  };
  return [
    {
      ...webPageLd({ type: "ProfilePage", path: t.path, name: t.seoTitle, description: t.seoDescription }),
      mainEntity: { "@id": personId },
      primaryImageOfPage: image,
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": personId,
      name: t.name,
      url,
      image,
      jobTitle: t.role,
      description: t.shortDescription,
      knowsAbout: t.expertise,
      knowsLanguage: t.languages,
      worksFor: { "@id": BUSINESS_ID },
      workLocation: { "@type": "Place", name: BUSINESS_NAME, address: POSTAL_ADDRESS },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: `${t.expertise[0]} with ${t.name} in Aerocity`,
      serviceType: t.expertise,
      description: t.shortDescription,
      provider: { "@id": BUSINESS_ID },
      areaServed: ["Aerocity", "Mahipalpur", "Dwarka", "New Delhi", "Gurgaon"].map((name) => ({ "@type": "Place", name })),
      offers: t.sessions.map((s) => ({
        "@type": "Offer",
        name: `${formatMinutes(s.minutes)} session with ${t.name}`,
        url,
        price: s.price,
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: s.price,
          priceCurrency: "INR",
          referenceQuantity: { "@type": "QuantitativeValue", value: s.minutes, unitCode: "MIN", unitText: "minutes" },
        },
      })),
    },
    faqLd(t.faqs),
    breadcrumbLd([
      { name: "Therapists", path: THERAPISTS_PATH },
      { name: t.name, path: t.path },
    ]),
  ];
}

/** JSON-LD for the list page: CollectionPage with an ItemList of every profile. */
export function therapistIndexLd(name: string, description: string) {
  return [
    webPageLd({ type: "CollectionPage", path: THERAPISTS_PATH, name, description }),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `Therapists at ${BUSINESS_NAME}`,
      numberOfItems: THERAPISTS.length,
      itemListElement: THERAPISTS.map((t, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: abs(t.path),
        name: `${t.name} – ${t.role}`,
      })),
    },
    breadcrumbLd([{ name: "Therapists", path: THERAPISTS_PATH }]),
  ];
}
