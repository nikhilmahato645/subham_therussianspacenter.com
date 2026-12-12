import type { MetadataRoute } from "next";
import { AREA_INDEX } from "./lib/location";
import { SITE_URL } from "./lib/site";
import { THERAPISTS, THERAPISTS_PATH } from "./lib/therapists";

export const dynamic = "force-static";

/**
 * Every indexable URL, each ending in "/" to match `trailingSlash: true` —
 * a mismatch would point the sitemap at redirects. Location pages are pulled
 * from AREA_INDEX so a new area can never be missing here.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly") => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  });

  return [
    page("/", 1, "weekly"),
    ...AREA_INDEX.map((a) => page(a.path, a.path === "/spa-in-aerocity/" ? 0.95 : 0.9, "weekly")),
    page(THERAPISTS_PATH, 0.8, "weekly"),
    ...THERAPISTS.map((t) => ({ ...page(t.path, 0.7, "weekly"), images: [`${SITE_URL}${t.photo}`] })),
    page("/about/", 0.7, "monthly"),
    page("/contact/", 0.8, "monthly"),
    page("/privacy-policy/", 0.3, "yearly"),
    page("/terms-and-conditions/", 0.3, "yearly"),
  ];
}
