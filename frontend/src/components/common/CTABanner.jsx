import { useSiteData } from "../../context/SiteDataContext";
import { telLink, whatsappLink } from "../../api/client";
import Heading from "./Heading";

/** "Need a fence for your site?" banner — content comes from admin (cta + settings). */
export default function CTABanner() {
  const { cta, settings } = useSiteData();
  return (
    <section className="section cta-section">
      <div className="container">
        <div className="cta">
          <span className="cta__orb cta__orb--1" />
          <span className="cta__orb cta__orb--2" />
          <span className="cta__lines" />
          <div className="cta__text">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow__slash">/</span>
              {cta.eyebrow}
            </p>
            <Heading as="h2" className="cta__title" lines={cta.title} />
            <p className="cta__desc">
              {cta.text}
            </p>
          </div>
          <div className="cta__actions">
            <a className="btn btn--white" href={telLink(settings.mobile)}>
              Call {settings.mobile_display}
            </a>
            <a className="btn btn--outline-light" href={whatsappLink(settings.whatsapp_number)} target="_blank" rel="noreferrer">
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
