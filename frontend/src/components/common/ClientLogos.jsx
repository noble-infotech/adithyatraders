import { useSiteData } from "../../context/SiteDataContext";

/** "Successfully worked in" strip — logos scroll in an infinite marquee (pauses on hover). */
export default function ClientLogos() {
  const { clients } = useSiteData();
  // duplicate list so the marquee loops seamlessly
  const loop = [...clients, ...clients, ...clients, ...clients];
  return (
    <section className="clients">
      <div className="container clients__inner">
        <p className="eyebrow clients__label">
          <span className="eyebrow__slash">/</span>Successfully worked in
        </p>
        <div className="clients__viewport">
          <div className="clients__track">
            {loop.map((c, i) => (
              <div className="clients__item" key={i} aria-hidden={i >= clients.length}>
                <img src={c.logo} alt={c.name} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
