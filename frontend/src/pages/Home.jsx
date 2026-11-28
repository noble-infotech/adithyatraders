import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useSiteData } from "../context/SiteDataContext";
import SectionHeader from "../components/common/SectionHeader";
import ClientLogos from "../components/common/ClientLogos";
import CTABanner from "../components/common/CTABanner";
import { whatsappLink } from "../api/client";
import Icon, { WhatsAppIcon } from "../components/common/Icon";
import { ArrowLink, FeatureLine, IndustryCard, ServiceTile } from "../components/cards/Cards";
import useInView from "../hooks/useInView";
import useCountUp from "../hooks/useCountUp";
import useParallax from "../hooks/useParallax";
import { splitTitle } from "../utils/text";

export default function Home() {
  return (
    <>
      <Hero />
      <WhoWeAre />
      <ServicesPreview />
      <Industries />
      <WhyChooseUs />
      <ClientLogos />
      <CTABanner />
    </>
  );
}

/* ================= HERO ================= */
function Hero() {
  const { home, settings } = useSiteData();
  const h = home.hero;
  const imgRef = useParallax(0.08, 18);
  const words1 = h.title_line1.split(" ");
  const words2 = h.title_line2.split(" ");

  return (
    <section className="hero">
      <div className="container">
        <div className="hero__top">
          <h1 className="hero__title" aria-label={`${h.title_line1} ${h.title_line2}`}>
            {[words1, words2].map((line, li) => (
              <span className="hero__line" key={li} aria-hidden="true">
                {line.map((w, wi) => (
                  <span className="hero__mask" key={wi}>
                    <span style={{ animationDelay: `${300 + (li * words1.length + wi) * 120}ms` }}>{w}</span>
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <div className="hero__side">
            <p>{h.subtitle}</p>
            <Link to="/services" className="btn btn--dark btn--sm">
              {h.button_text}
            </Link>
          </div>
        </div>

        <div className="hero__media">
          <div className="hero__img" ref={imgRef}>
            <img src={h.image} alt="Fencing" />
          </div>
          <HeroStats stats={h.stats} />
          <a className="hero__wa" href={whatsappLink(settings.whatsapp_number)} target="_blank" rel="noreferrer" aria-label="WhatsApp">
            <WhatsAppIcon size={22} />
          </a>
        </div>
      </div>
    </section>
  );
}

function HeroStats({ stats }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  return (
    <div ref={ref} className="hero__stats">
      {stats.map((s, i) => (
        <Stat key={i} stat={s} start={inView} />
      ))}
    </div>
  );
}

function Stat({ stat, start }) {
  const n = useCountUp(stat.value, start, 1800);
  return (
    <div className="hero__stat">
      <strong>{stat.value != null ? `${n}${stat.suffix || ""}` : stat.text}</strong>
      <span>{stat.label}</span>
    </div>
  );
}

/* ================= WHO WE ARE ================= */
function WhoWeAre() {
  const w = useSiteData().home.who_we_are;
  return (
    <section className="section">
      <div className="container">
        <SectionHeader eyebrow={w.eyebrow} titleLines={splitTitle(w.title)} side={w.side_text} />
        <div className="who__grid">
          <div className="who__card who__card--light">
            <p className="eyebrow">
              <span className="eyebrow__slash">/</span>
              {w.card_label}
            </p>
            <div>
              <p className="who__text">{w.card_text}</p>
              <Link to="/about" className="btn btn--outline btn--sm">
                Learn More
              </Link>
            </div>
          </div>
          <div className="who__card who__card--img img-zoom">
            <img src={w.image} alt="Precast boundary wall" loading="lazy" />
          </div>
          <div className="who__card who__card--dark">
            <span className="who__spin" aria-hidden="true" />
            <h3>{w.commitment_title}</h3>
            <div>
              <p className="who__text">{w.commitment_text}</p>
              <ArrowLink to="/about" light>
                About Us
              </ArrowLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


/* ================= SERVICES PREVIEW ================= */
function ServicesPreview() {
  const { home, services } = useSiteData();
  const h = home.services_header;
  const list = services.filter((s) => s.show_on_home).sort((a, b) => a.home_order - b.home_order);
  const top = list.slice(0, 2);
  const bottom = list.slice(2, 5);

  return (
    <section className="section section--flush-top">
      <div className="container">
        <SectionHeader
          eyebrow={h.eyebrow}
          title={h.title}
          side={h.side_text}
          action={
            <Link to="/services" className="btn btn--dark btn--sm">
              See All
            </Link>
          }
        />
        <div className="svc-grid svc-grid--2">
          {top.map((s) => (
            <ServiceTile key={s.id} service={s} />
          ))}
        </div>
        <div className="svc-grid svc-grid--3">
          {bottom.map((s) => (
            <ServiceTile key={s.id} service={s} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= INDUSTRIES SLIDER ================= */
function Industries() {
  const { home, industries } = useSiteData();
  const h = home.industries_header;
  const trackRef = useRef(null);
  const [active, setActive] = useState(1);
  const [progress, setProgress] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateProgress = () => {
    const t = trackRef.current;
    if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    setProgress(max > 0 ? t.scrollLeft / max : 1);
    setEdges({ start: t.scrollLeft <= 4, end: t.scrollLeft >= max - 4 });
  };

  useEffect(() => {
    updateProgress();
    window.addEventListener("resize", updateProgress);
    return () => window.removeEventListener("resize", updateProgress);
  }, []);

  const go = (dir) => {
    const next = Math.min(industries.length - 1, Math.max(0, active + dir));
    setActive(next);
    const t = trackRef.current;
    const card = t?.children[next];
    if (t && card) t.scrollTo({ left: card.offsetLeft - t.offsetLeft, behavior: "smooth" });
  };

  // drag to scroll (desktop)
  const drag = useRef({ down: false, x: 0, left: 0 });
  const onDown = (e) => {
    drag.current = { down: true, x: e.pageX, left: trackRef.current.scrollLeft };
    trackRef.current.classList.add("is-dragging");
  };
  const onMove = (e) => {
    if (!drag.current.down) return;
    trackRef.current.scrollLeft = drag.current.left - (e.pageX - drag.current.x);
  };
  const onUp = () => {
    drag.current.down = false;
    trackRef.current?.classList.remove("is-dragging");
  };

  return (
    <section className="section section--flush-top">
      <div className="container">
        <SectionHeader
          eyebrow={h.eyebrow}
          titleLines={splitTitle(h.title)}
          side={h.side_text}
          action={
            <div className="slider-ctrl">
              <button className="slider-ctrl__btn" onClick={() => go(-1)} disabled={active === 0 && edges.start} aria-label="Previous">
                <Icon name="arrowLeft" size={16} />
              </button>
              <span className="slider-ctrl__bar">
                <span style={{ transform: `scaleX(${Math.max(0.25, (active + 1) / industries.length, progress)})` }} />
              </span>
              <button
                className="slider-ctrl__btn"
                onClick={() => go(1)}
                disabled={active === industries.length - 1 && edges.end}
                aria-label="Next"
              >
                <Icon name="arrowRight" size={16} />
              </button>
            </div>
          }
        />
        <div
          className="ind-track"
          ref={trackRef}
          onScroll={updateProgress}
          onMouseDown={onDown}
          onMouseMove={onMove}
          onMouseUp={onUp}
          onMouseLeave={onUp}
        >
          {industries.map((item, i) => (
            <div key={item.id} className="ind-track__item">
              <IndustryCard item={item} active={i === active} onHover={() => setActive(i)} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= WHY CHOOSE US ================= */
function WhyChooseUs() {
  const { home, home_features } = useSiteData();
  const h = home.why_header;
  const imgRef = useParallax(0.1);
  return (
    <section className="section section--flush-top">
      <div className="container">
        <SectionHeader eyebrow={h.eyebrow} titleLines={splitTitle(h.title)} side={h.side_text} />
        <div className="why__grid">
          <div className="why__img">
            <div className="why__img-inner" ref={imgRef}>
              <img src={h.image} alt="Chain link fence at sunset" loading="lazy" />
            </div>
          </div>
          <div className="why__features">
            {home_features.map((f) => (
              <FeatureLine key={f.id} item={f} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
