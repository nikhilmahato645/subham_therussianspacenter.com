import Link from "next/link";
import PageHero from "../components/PageHero";
import LegalContact from "../components/LegalContact";
import { SITE_URL, breadcrumbLd, jsonLd, pageMetadata, webPageLd } from "../lib/site";

const TITLE = "Terms & Conditions | The Russian Spa Center";
const DESCRIPTION =
  "Terms and conditions for using therussianspacenter.com and booking spa and massage services at The Russian Spa Center, New Delhi.";
const UPDATED = "6 December 2026";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/terms-and-conditions/" });

export default function TermsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            webPageLd({ path: "/terms-and-conditions/", name: TITLE, description: DESCRIPTION }),
            breadcrumbLd([{ name: "Terms & Conditions", path: "/terms-and-conditions/" }])
          ),
        }}
      />
      <PageHero crumb="Terms & Conditions" title="Terms & Conditions" lead="The terms that apply when you use our website or book a spa service with us." />

      <section className="section">
        <div className="container legal">
          <p className="legal__updated">Last updated: {UPDATED}</p>
          <p>
            Welcome to The Russian Spa Center. These Terms &amp; Conditions (&ldquo;Terms&rdquo;) govern your use of our website{" "}
            <a href={`${SITE_URL}/`}>therussianspacenter.com</a> and any services we provide. By using the website or our
            services, you agree to these Terms. If you do not agree, please do not use them.
          </p>

          <h2>1. Services</h2>
          <p>
            The Russian Spa Center provides professional spa, massage and wellness services only. All services are subject to
            availability and confirmation. Treatments are for relaxation and general wellbeing and are not a substitute
            for medical diagnosis or treatment.
          </p>

          <h2>2. Eligibility and conduct</h2>
          <p>
            You must be at least 18 years old to book or receive our services. You agree to give accurate information
            when booking and to treat our therapists and staff with courtesy and respect. We may refuse or end a service,
            without refund, if a guest behaves inappropriately, requests services outside our professional menu, or is
            under the influence of alcohol or drugs.
          </p>

          <h2>3. Bookings, changes and cancellations</h2>
          <ul>
            <li>Appointments can be booked by phone, WhatsApp, email or in person. Walk-ins are welcome subject to availability.</li>
            <li>
              Please tell us as early as possible if you need to change or cancel — ideally at least two hours before your
              appointment — so the slot can be offered to another guest.
            </li>
            <li>
              We may need to reschedule or cancel an appointment because of therapist availability, safety concerns or
              unforeseen events. If so, we will tell you as soon as practicable and offer another time.
            </li>
            <li>Hotel and home visits are subject to therapist availability and a safe, suitable space for treatment.</li>
          </ul>

          <h2>4. Prices and payment</h2>
          <p>
            Prices are shown on our <Link href="/#pricing">price list</Link> and confirmed before your session begins. We
            accept cash, UPI and major debit and credit cards. Offers cannot be combined unless stated, and we may change
            prices from time to time; the price confirmed at booking applies to that booking.
          </p>

          <h2>5. Health and safety</h2>
          <p>
            Spa treatments involve physical contact and therapeutic techniques. Before your treatment, please tell us
            about any medical conditions, injuries, allergies, pregnancy or medication. If you are unsure whether a
            treatment is suitable, consult your doctor before booking. You can ask your therapist to change the pressure
            or stop the treatment at any time. We are not liable for reactions arising from health information that was
            not disclosed.
          </p>

          <h2>6. Personal belongings</h2>
          <p>
            Please keep valuables with you or leave them at home. While we take care of our premises, we cannot accept
            responsibility for loss of or damage to personal belongings.
          </p>

          <h2>7. Intellectual property</h2>
          <p>
            All content on this website — text, images, logos, graphics and design — is owned by or licensed to The Russian Spa
            Center. You may not copy, reproduce or distribute it without our prior written consent.
          </p>

          <h2>8. Limitation of liability</h2>
          <p>
            To the fullest extent permitted by law, The Russian Spa Center is not liable for any indirect, incidental or
            consequential loss arising from your use of the website or our services. Our total liability for any claim
            relating to a service is limited to the amount you paid for that service.
          </p>

          <h2>9. Third-party links</h2>
          <p>
            Our website links to third-party services such as WhatsApp, Google Maps and social media. We are not
            responsible for their content or practices; please review their own terms and privacy policies.
          </p>

          <h2>10. Changes to these Terms</h2>
          <p>
            We may update these Terms at any time. The latest version will be posted on this page with a revised date.
            Continued use of the website or our services means you accept the updated Terms. See also our{" "}
            <Link href="/privacy-policy/">Privacy Policy</Link>.
          </p>

          <h2>11. Governing law and jurisdiction</h2>
          <p>
            These Terms are governed by the laws of India. Any disputes are subject to the exclusive jurisdiction of the
            courts in New Delhi, India.
          </p>

          <h2>12. Contact</h2>
          <LegalContact />
        </div>
      </section>
    </>
  );
}
