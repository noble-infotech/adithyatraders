import { Link } from "react-router-dom";
import Icon from "../common/Icon";

/* ---------- Arrow link: "Learn More (→)" ---------- */
export function ArrowLink({ to, href, children, light = false, onClick }) {
  const inner = (
    <>
      {children}
      <span className="arrow-link__circle">
        <Icon name="arrowRight" size={14} strokeWidth={2.2} />
      </span>
    </>
  );
  const cls = `arrow-link ${light ? "arrow-link--light" : ""}`;
  if (href) return <a className={cls} href={href}>{inner}</a>;
  if (onClick) return <button className={cls} onClick={onClick}>{inner}</button>;
  return <Link className={cls} to={to}>{inner}</Link>;
}

/* ---------- Home: image tile with title overlay ---------- */
export function ServiceTile({ service, tall = false }) {
  return (
    <div className={`service-tile hover-parent ${tall ? "service-tile--tall" : ""}`}>
      <Link to={`/services#${service.slug}`} className="service-tile__link">
        <div className="img-zoom service-tile__img">
          <img src={service.image} alt={service.title} loading="lazy" />
        </div>
        <div className="service-tile__shade" />
        <div className="service-tile__text">
          <h3>{service.title}</h3>
          <p>{service.home_summary || service.description}</p>
        </div>
        <span className="service-tile__go">
          <Icon name="arrowRight" size={16} />
        </span>
      </Link>
    </div>
  );
}

/* ---------- Services page: full card with bullets ---------- */
export function ServiceCard({ service, index, onEnquire }) {
  return (
    <div className="service-card hover-parent" id={service.slug}>
      <div className="img-zoom service-card__img">
        <img src={service.image} alt={service.title} loading="lazy" />
        <span className="service-card__num">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="service-card__body">
        <h3>{service.title}</h3>
        <p>{service.description}</p>
        <ul>
          {service.points.map((pt, i) => (
            <li key={i}>{pt}</li>
          ))}
        </ul>
        <button className="btn btn--outline btn--sm service-card__btn" onClick={() => onEnquire?.(service)}>
          Enquire
        </button>
      </div>
    </div>
  );
}

/* ---------- Home: industry slider card ---------- */
export function IndustryCard({ item, active, onHover }) {
  return (
    <article className={`industry-card hover-parent ${active ? "is-active" : ""}`} onMouseEnter={onHover}>
      <div className="img-zoom industry-card__img">
        <img src={item.image} alt={item.title} loading="lazy" draggable="false" />
      </div>
      <div className="industry-card__body">
        <span className="icon-circle industry-card__icon">
          <Icon name={item.icon} size={18} />
        </span>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>
    </article>
  );
}

/* ---------- Home: "why choose" feature (line on top) ---------- */
export function FeatureLine({ item }) {
  return (
    <div className="feature-line">
      <span className="feature-line__bar" />
      <h3>{item.title}</h3>
      <p>{item.text}</p>
      <ArrowLink to={item.link}>{item.link_text}</ArrowLink>
    </div>
  );
}

/* ---------- About: bordered icon card ---------- */
export function IconCard({ item }) {
  return (
    <div className="icon-card hover-parent">
      <span className="icon-circle">
        <Icon name={item.icon} size={18} />
      </span>
      <h3>{item.title}</h3>
      <p>{item.text}</p>
    </div>
  );
}

/* ---------- Services: process step ---------- */
export function ProcessCard({ step }) {
  return (
    <div className="process-card hover-parent">
      <span className="process-card__num">{step.number}</span>
      <h3>{step.title}</h3>
      <p>{step.text}</p>
      <span className="process-card__line" />
    </div>
  );
}

/* ---------- Services: "sites we fence" chip ---------- */
export function SiteChip({ item }) {
  return (
    <div className="site-chip hover-parent">
      <span className="icon-circle">
        <Icon name={item.icon} size={17} />
      </span>
      <span>{item.name}</span>
    </div>
  );
}

/* ---------- Contact: small info card ---------- */
export function InfoCard({ icon, title, children }) {
  return (
    <div className="info-card hover-parent">
      <span className="icon-circle">
        <Icon name={icon} size={18} />
      </span>
      <h3>{title}</h3>
      <div className="info-card__body">{children}</div>
    </div>
  );
}
