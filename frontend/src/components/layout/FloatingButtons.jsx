import { useSettings } from "../../context/SiteDataContext";
import { whatsappLink } from "../../api/client";
import useScrolled from "../../hooks/useScrolled";
import { WhatsAppIcon } from "../common/Icon";
import Icon from "../common/Icon";

/** Floating WhatsApp (pulsing) + back-to-top button + top scroll-progress bar. */
export default function FloatingButtons() {
  const s = useSettings();
  const { scrolled, progress } = useScrolled(600);

  return (
    <>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />

      <a
        className="wa-float"
        href={whatsappLink(s.whatsapp_number, "Hi Adhithya Enterprises, I need a fencing quotation.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <span className="wa-float__ring" />
        <span className="wa-float__ring wa-float__ring--2" />
        <WhatsAppIcon size={26} />
        <span className="wa-float__tip">Chat with us</span>
      </a>

      <button
        className={`to-top ${scrolled ? "is-visible" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        <svg className="to-top__ring" viewBox="0 0 44 44">
          <circle cx="22" cy="22" r="20" style={{ strokeDashoffset: 126 - 126 * progress }} />
        </svg>
        <Icon name="arrowUp" size={18} />
      </button>
    </>
  );
}
