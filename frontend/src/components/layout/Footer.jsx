import { Link } from "react-router-dom";
import { useSiteData } from "../../context/SiteDataContext";
import { telLink, whatsappLink } from "../../api/client";
import Icon from "../common/Icon";
import { NAV_LINKS } from "./Navbar";

const socialIcon = { whatsapp: "whatsapp", phone: "phone", email: "mail" };

export default function Footer() {
  const { settings: s, services } = useSiteData();
  const footerServices = services.filter((x) => x.footer_title);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <img src={s.logo} alt={s.company_name} />
            </Link>
            <p>{s.tagline}</p>
            <div className="footer__social">
              {s.social_links.map((l) => (
                <a key={l.platform} href={l.url} target="_blank" rel="noreferrer" aria-label={l.label}>
                  {l.platform === "whatsapp" ? <span className="footer__wa">WA</span> : <Icon name={socialIcon[l.platform]} size={14} />}
                </a>
              ))}
            </div>
          </div>

          <div className="footer__col">
            <h4>Pages</h4>
            {NAV_LINKS.map((l) => (
              <Link key={l.to} to={l.to}>
                {l.label}
              </Link>
            ))}
          </div>

          <div className="footer__col">
            <h4>Services</h4>
            {footerServices.map((sv) => (
              <Link key={sv.id} to={`/services#${sv.slug}`}>
                {sv.footer_title}
              </Link>
            ))}
          </div>

          <div className="footer__col">
            <h4>Contact</h4>
            <a href={telLink(s.mobile)}>{s.mobile}</a>
            <a href={whatsappLink(s.whatsapp_number)} target="_blank" rel="noreferrer">
              {s.whatsapp} (WhatsApp)
            </a>
            <a href={`mailto:${s.email}`}>{s.email}</a>
            <a href={s.google_maps_url} target="_blank" rel="noreferrer">
              {s.full_address}
            </a>
            <span>GST: {s.gst_number}</span>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {s.copyright_year} {s.company_name}. All rights reserved. &nbsp;·&nbsp; GST: {s.gst_number}
          </span>
          <span className="footer__areas">
            <Icon name="pin" size={13} className="topbar__pin" /> {s.footer_areas}
          </span>
        </div>
      </div>
    </footer>
  );
}
