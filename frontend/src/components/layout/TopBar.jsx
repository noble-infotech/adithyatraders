import { useSettings } from "../../context/SiteDataContext";
import { telLink, whatsappLink } from "../../api/client";
import Icon from "../common/Icon";

/** Olive strip above the navbar: address · phone · WhatsApp · email · GST (all from admin). */
export default function TopBar() {
  const s = useSettings();
  return (
    <div className="topbar">
      <div className="topbar__inner">
        <span className="topbar__item">
          <Icon name="pin" size={13} className="topbar__pin" />
          {s.full_address}
        </span>
        <a className="topbar__item" href={telLink(s.mobile)}>
          <Icon name="phone" size={12} />
          {s.mobile_display}
        </a>
        <a className="topbar__item" href={whatsappLink(s.whatsapp_number)} target="_blank" rel="noreferrer">
          <strong>WhatsApp</strong> {s.whatsapp_display}
        </a>
        <a className="topbar__item" href={`mailto:${s.email}`}>
          <Icon name="mail" size={12} />
          {s.email}
        </a>
        <span className="topbar__item">
          <strong>GST</strong> {s.gst_number}
        </span>
      </div>
    </div>
  );
}
