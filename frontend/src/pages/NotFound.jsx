import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container" style={{ textAlign: "center", padding: "80px 24px" }}>
        <p className="eyebrow">
          <span className="eyebrow__slash">/</span>404
        </p>
        <h1 className="section-title" style={{ marginBottom: 24 }}>
          This page is outside our fence.
        </h1>
        <Link to="/" className="btn btn--dark">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
