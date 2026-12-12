import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/site";

export const dynamic = "force-static";

/**
 * Everything is crawlable — including AI answer-engine crawlers (GPTBot,
 * ClaudeBot, PerplexityBot, Google-Extended), which a local business wants
 * citing it. Only tracking-parameter duplicates are held back.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/*?*utm_", "/*?*fbclid=", "/*?*gclid="],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
