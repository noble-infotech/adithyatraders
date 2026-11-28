import { useNavigate } from "react-router-dom";
import { useSiteData } from "../context/SiteDataContext";
import PageHero from "../components/common/PageHero";
import SectionHeader from "../components/common/SectionHeader";
import ClientLogos from "../components/common/ClientLogos";
import CTABanner from "../components/common/CTABanner";
import { ProcessCard, ServiceCard, SiteChip } from "../components/cards/Cards";

export default function Services() {
  const { services, services_page: sp, process_steps, site_types } = useSiteData();
  const navigate = useNavigate();

  // "Enquire" → contact page with the fencing type pre-selected
  const enquire = (service) => navigate(`/contact?service=${service.slug}#enquiry`);

  return (
    <>
      <PageHero eyebrow="Services" title="Our Services" image={sp.hero_image} />

      <section className="section">
        <div className="container">
          <SectionHeader center eyebrow={sp.eyebrow} title={sp.title} side={sp.intro} />
          <div className="services-grid">
            {services.map((s, i) => (
              <ServiceCard key={s.id} service={s} index={i} onEnquire={enquire} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--flush-top">
        <div className="container">
          <SectionHeader eyebrow="How We Work" title="From Site Visit to Handover" />
          <div className="process">
            <span className="process__track" aria-hidden="true" />
            {process_steps.map((st) => (
              <ProcessCard key={st.id} step={st} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--flush-top">
        <div className="container">
          <SectionHeader eyebrow="Ideal For" title="Sites We Fence" />
          <div className="sites-grid">
            {site_types.map((s) => (
              <SiteChip key={s.id} item={s} />
            ))}
          </div>
        </div>
      </section>

      <ClientLogos />
      <CTABanner />
    </>
  );
}
