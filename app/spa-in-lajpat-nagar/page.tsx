import LocationPage from "../components/LocationPage";
import { locationLd } from "../lib/location";
import { jsonLd, pageMetadata } from "../lib/site";
import { LAJPAT_NAGAR } from "./data";

const { seo, path } = LAJPAT_NAGAR;

export const metadata = pageMetadata({
  title: seo.title,
  description: seo.description,
  path,
  ogTitle: seo.ogTitle,
  ogDescription: seo.ogDescription,
  keywords: seo.keywords,
});

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(...locationLd(LAJPAT_NAGAR)) }} />
      <LocationPage c={LAJPAT_NAGAR} />
    </>
  );
}
