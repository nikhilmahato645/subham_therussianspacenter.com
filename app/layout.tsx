import "./theme.css";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import { TASA_Orbiter } from "next/font/google";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingActions from "./components/FloatingActions";
import { BUSINESS_NAME, LOCAL_BUSINESS_LD, SITE_URL, jsonLd } from "./lib/site";

/**
 * Fonts are self-hosted by next/font (downloaded at build time), so there is
 * no render-blocking request to Google Fonts. TASA Orbiter is the display
 * face razorpay.com uses. Body text uses the device's own system font, so it
 * needs no download at all.
 */
const tasa = TASA_Orbiter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-tasa",
  // next/font has no metric overrides for this face yet; fall back to the system sans.
  adjustFontFallback: false,
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "The Russian Spa Center | Best Russian Spa & Body Massage in Aerocity, Delhi",
    template: "%s | The Russian Spa Center",
  },
  description:
    "The Russian Spa Center, New Delhi — full body massage, Russian massage, couple spa and hotel & home spa near IGI Airport. Private rooms, certified therapists. Open 24x7.",
  applicationName: BUSINESS_NAME,
  authors: [{ name: BUSINESS_NAME, url: SITE_URL }],
  creator: BUSINESS_NAME,
  publisher: BUSINESS_NAME,
  category: "Health & Beauty",
  formatDetection: { telephone: false, email: false, address: false },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
  other: {
    "geo.region": "IN-DL",
    "geo.placename": "Aerocity, New Delhi",
    "geo.position": "28.5515766;77.1180454",
    ICBM: "28.5515766, 77.1180454",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${tasa.variable}`}>
      <body>
        {/* The business entity, once per page. Page-level nodes reference it by @id. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(LOCAL_BUSINESS_LD) }} />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
