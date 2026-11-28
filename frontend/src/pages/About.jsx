import { useSiteData } from "../context/SiteDataContext";
import PageHero from "../components/common/PageHero";
import Heading from "../components/common/Heading";
import SectionHeader from "../components/common/SectionHeader";
import CTABanner from "../components/common/CTABanner";
import { IconCard } from "../components/cards/Cards";
import useParallax from "../hooks/useParallax";

export default function About() {
  const { about, about_features, service_areas } = useSiteData();
  const [dark, light, accent] = about.blocks;
  const missionImg = useParallax(0.08);

  return (
    <>
      <PageHero eyebrow="About" title="About Us" image={about.hero_image} />

      {/* ---------- Who / What / Our Way ---------- */}
      <section className="section">
        <div className="container about-blocks">
          <AboutBlock block={dark} />
          <div className="about-blocks__img img-zoom">
            <img src={about.block_image} alt="Chain link fencing" loading="lazy" />
          </div>
          <AboutBlock block={light} />
          <AboutBlock block={accent} />
        </div>
      </section>

      {/* ---------- Tagline band ---------- */}
      <section className="about-band">
        <div className="container about-band__inner">
          <BandTitle lines={about.band_title} />
          <p className="about-band__text">
            {about.band_text}
          </p>
        </div>
      </section>

      {/* ---------- Mission / Vision ---------- */}
      <section className="section">
        <div className="container mv">
          <div className="mv__text">
            <div>
              <p className="eyebrow">
                <span className="eyebrow__slash">/</span>Mission
              </p>
              <Heading as="h2" className="mv__title" lines="Our Mission" />
              <p className="mv__para">{about.mission}</p>
            </div>
            <div>
              <p className="eyebrow">
                <span className="eyebrow__slash">/</span>Vision
              </p>
              <Heading as="h2" className="mv__title" lines="Our Vision" />
              <p className="mv__para">{about.vision}</p>
            </div>
          </div>
          <div className="mv__img">
            <div className="mv__img-inner" ref={missionImg}>
              <img src={about.mission_image} alt="Fence around solar panels at sunset" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Why clients choose us ---------- */}
      <section className="section section--flush-top">
        <div className="container">
          <SectionHeader eyebrow="What Sets Us Apart" title="Why Clients Choose Us" />
          <div className="about-features">
            {about_features.map((f) => (
              <IconCard key={f.id} item={f} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Where we work ---------- */}
      <section className="section section--flush-top">
        <div className="container">
          <SectionHeader eyebrow="Service Areas" title="Where We Work" />
          <div className="areas">
            {service_areas.map((a) => (
              <div key={a.id} className={`area-pill ${a.highlighted ? "area-pill--dark" : ""}`}>
                {a.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

function AboutBlock({ block }) {
  return (
    <div className={`about-block about-block--${block.style}`}>
      <span className="about-block__num" aria-hidden="true">
        {String(block.number).padStart(2, "0")}
      </span>
      <h3>
        {block.number}. {block.title}
      </h3>
      <p>{block.text}</p>
    </div>
  );
}

/** Three-line statement shown in the grey band. */
function BandTitle({ lines }) {
  return (
    <h2 className="band-title">
      {lines.map((l, i) => (
        <span key={i} className="band-title__line">
          {l}
        </span>
      ))}
    </h2>
  );
}
