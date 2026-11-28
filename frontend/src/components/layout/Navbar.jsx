import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useSettings } from "../../context/SiteDataContext";
import { whatsappLink } from "../../api/client";
import Icon from "../common/Icon";

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const s = useSettings();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });
  const linkRefs = useRef([]);

  const activeIndex = Math.max(
    0,
    NAV_LINKS.findIndex((l) => (l.to === "/" ? pathname === "/" : pathname.startsWith(l.to)))
  );

  // move the sliding pill under a given link
  const moveTo = useCallback((i) => {
    const el = linkRefs.current[i];
    if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
  }, []);

  useLayoutEffect(() => moveTo(activeIndex), [activeIndex, moveTo]);

  useEffect(() => {
    const onResize = () => moveTo(activeIndex);
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [activeIndex, moveTo]);

  // close mobile menu on route change and lock scroll while open
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (open) window.scrollTo({ top: 0 });
    document.body.style.overflow = open ? "hidden" : "";
    document.body.classList.toggle("menu-open", open);
  }, [open]);

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__logo" aria-label={s.company_name}>
          <img src={s.logo} alt={s.company_name} />
        </Link>

        <nav className="navbar__pill" onMouseLeave={() => moveTo(activeIndex)} aria-label="Main">
          <span
            className="navbar__indicator"
            style={{ transform: `translateX(${pill.left}px)`, width: pill.width, opacity: pill.ready ? 1 : 0 }}
          />
          {NAV_LINKS.map((l, i) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              ref={(el) => (linkRefs.current[i] = el)}
              onMouseEnter={() => moveTo(i)}
              className={({ isActive }) => `navbar__link ${isActive ? "is-active" : ""}`}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar__actions">
          <Link to="/contact" className="btn btn--dark btn--sm">
            Get a Quote
          </Link>
          <a className="btn btn--outline btn--sm" href={whatsappLink(s.whatsapp_number)} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </div>

        <button
          className={`navbar__burger ${open ? "is-open" : ""}`}
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* mobile drawer */}
      <div className={`mobile-menu ${open ? "is-open" : ""}`}>
        <nav className="mobile-menu__links">
          {NAV_LINKS.map((l, i) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              style={{ transitionDelay: open ? `${120 + i * 70}ms` : "0ms" }}
              className={({ isActive }) => `mobile-menu__link ${isActive ? "is-active" : ""}`}
            >
              {l.label}
              <Icon name="arrowRight" size={20} />
            </NavLink>
          ))}
        </nav>
        <div className="mobile-menu__actions" style={{ transitionDelay: open ? "420ms" : "0ms" }}>
          <Link to="/contact" className="btn btn--dark">
            Get a Quote
          </Link>
          <a className="btn btn--outline" href={whatsappLink(s.whatsapp_number)} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
