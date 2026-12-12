import { ADDRESS_ONE_LINE, BUSINESS_NAME, EMAIL, PHONE_DISPLAY, PHONE_E164 } from "../lib/site";

export default function LegalContact() {
  return (
    <div className="legal__contact">
      <p>
        <strong>{BUSINESS_NAME}</strong>
        <br />
        {ADDRESS_ONE_LINE}
        <br />
        Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <br />
        Phone: <a href={`tel:${PHONE_E164}`}>{PHONE_DISPLAY}</a>
      </p>
    </div>
  );
}
