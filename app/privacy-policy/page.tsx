import Link from "next/link";
import PageHero from "../components/PageHero";
import LegalContact from "../components/LegalContact";
import { SITE_URL, breadcrumbLd, jsonLd, pageMetadata, webPageLd } from "../lib/site";

const TITLE = "Privacy Policy | The Russian Spa Center";
const DESCRIPTION =
  "How The Russian Spa Center collects, uses and protects your personal information when you visit therussianspacenter.com or book a spa service.";
const UPDATED = "6 December 2026";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/privacy-policy/" });

export default function PrivacyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            webPageLd({ path: "/privacy-policy/", name: TITLE, description: DESCRIPTION }),
            breadcrumbLd([{ name: "Privacy Policy", path: "/privacy-policy/" }])
          ),
        }}
      />
      <PageHero crumb="Privacy Policy" title="Privacy Policy" lead="Your privacy matters to us. This policy explains what we collect, why, and the choices you have." />

      <section className="section">
        <div className="container legal">
          <p className="legal__updated">Last updated: {UPDATED}</p>
          <p>
            At The Russian Spa Center (&ldquo;we&rdquo;, &ldquo;our&rdquo; or &ldquo;us&rdquo;), your privacy is important to
            us. This Privacy Policy explains how we collect, use, disclose and safeguard your information when you visit
            our website <a href={`${SITE_URL}/`}>therussianspacenter.com</a> or use our services. By using our website or
            services, you agree to this policy.
          </p>

          <h2>1. Information we collect</h2>
          <ul>
            <li>
              <strong>Contact and booking details</strong> you choose to give us by phone, WhatsApp, email or in person —
              such as your name, phone number, email address, preferred treatment, appointment time and, for hotel or
              home visits, your hotel name or address.
            </li>
            <li>
              <strong>Health information you volunteer</strong>, such as injuries, allergies or pregnancy, so that our
              therapist can adapt your treatment safely.
            </li>
            <li>
              <strong>Technical data</strong> collected automatically by our hosting provider, such as IP address,
              browser type and pages visited, used to keep the website secure and working.
            </li>
          </ul>
          <p>
            Our booking form does not send information to our servers. It prepares a message that you send yourself
            through WhatsApp or your email app, which are governed by their own privacy policies.
          </p>

          <h2>2. How we use your information</h2>
          <ul>
            <li>To confirm, manage and deliver your booking and spa services.</li>
            <li>To respond to your questions and send service-related messages.</li>
            <li>To keep treatments safe and suitable for you.</li>
            <li>To improve our website and services, and to detect and prevent fraud or misuse.</li>
          </ul>

          <h2>3. Sharing of information</h2>
          <p>We do not sell or rent your personal information. We share it only:</p>
          <ul>
            <li>With service providers who help us run the business (for example, website hosting or payment processing), under confidentiality obligations.</li>
            <li>When required by law, or to protect the rights, safety and property of our guests, staff or business.</li>
          </ul>

          <h2>4. Third-party services on this website</h2>
          <p>
            Our pages include an embedded Google Map and links to WhatsApp, Google and social media. When you use these,
            the provider may collect information under its own privacy policy. Our fonts are hosted on our own server.
          </p>

          <h2>5. Cookies</h2>
          <p>
            Our website does not set advertising or tracking cookies of its own. Embedded services such as Google Maps
            may set cookies. You can block or delete cookies in your browser settings; the site will continue to work.
            If we add analytics in future, we will update this policy.
          </p>

          <h2>6. Data retention</h2>
          <p>
            We keep booking information only as long as needed to provide our services and meet legal and accounting
            requirements. When it is no longer required, we delete or anonymise it securely.
          </p>

          <h2>7. Security</h2>
          <p>
            We use reasonable technical and organisational measures to protect your data. No method of transmission or
            storage over the internet is completely secure, so absolute security cannot be guaranteed.
          </p>

          <h2>8. Your rights</h2>
          <p>
            Subject to applicable law, including India&apos;s Digital Personal Data Protection Act, 2023, you may ask to
            access, correct or erase your personal information, withdraw consent, or raise a grievance. Contact us using
            the details below and we will respond within a reasonable time.
          </p>

          <h2>9. Children</h2>
          <p>Our services are intended for adults aged 18 and over. We do not knowingly collect information from children.</p>

          <h2>10. Changes to this policy</h2>
          <p>
            We may update this policy from time to time. The latest version will always be on this page with a revised
            &ldquo;last updated&rdquo; date. Please also read our <Link href="/terms-and-conditions/">Terms &amp; Conditions</Link>.
          </p>

          <h2>11. Contact us</h2>
          <p>For privacy questions, requests or grievances, contact:</p>
          <LegalContact />
        </div>
      </section>
    </>
  );
}
