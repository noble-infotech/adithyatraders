import { Link } from "react-router-dom";

/** Inner-page banner: background image (slow zoom), eyebrow, title, breadcrumb. */
export default function PageHero({ eyebrow, title, image, crumb }) {
  return (
    <section className="page-hero">
      <div className="page-hero__bg" style={{ backgroundImage: `url(${image})` }} />
      <div className="page-hero__shade" />
      <div className="container page-hero__content">
        <p className="eyebrow eyebrow--light page-hero__eyebrow">
          <span className="eyebrow__slash">/</span>
          {eyebrow}
        </p>
        <h1 className="page-hero__title">
          {title.split(" ").map((w, i) => (
            <span className="page-hero__mask" key={i}>
              <span style={{ animationDelay: `${250 + i * 110}ms` }}>{w}</span>
            </span>
          ))}
        </h1>
        <nav className="page-hero__crumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>{crumb || title}</span>
        </nav>
      </div>
    </section>
  );
}
