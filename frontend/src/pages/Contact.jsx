import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useSiteData } from "../context/SiteDataContext";
import { API_URL, submitEnquiry, telLink, whatsappLink } from "../api/client";
import PageHero from "../components/common/PageHero";
import SectionHeader from "../components/common/SectionHeader";
import Heading from "../components/common/Heading";
import Icon, { WhatsAppIcon } from "../components/common/Icon";

export default function Contact() {
  const { settings: s, contact_page: cp } = useSiteData();

  return (
    <>
      <PageHero eyebrow="Contact" title="Contact Us" image={cp.hero_image} />

      {/* ---------- Connect / image / map / address ---------- */}
      <section className="section">
        <div className="container contact-grid">
          <div className="connect">
            <Heading as="h2" className="connect__title" lines={`Connect with ${s.short_name}`} />
            <ul className="connect__list">
              <ContactRow icon="phone" label="Mobile">
                <a href={telLink(s.mobile)}>{s.mobile}</a>
              </ContactRow>
              <ContactRow icon="whatsapp" label="WhatsApp" green>
                <a href={whatsappLink(s.whatsapp_number)} target="_blank" rel="noreferrer">
                  {s.whatsapp}
                </a>
              </ContactRow>
              <ContactRow icon="mail" label="Email">
                <a href={`mailto:${s.email}`}>{s.email}</a>
              </ContactRow>
              <ContactRow icon="file" label="GST No.">
                <span>{s.gst_number}</span>
              </ContactRow>
            </ul>
          </div>

          <div className="contact-img img-zoom">
            <img src={cp.side_image} alt="Fencing gate at a solar site" loading="lazy" />
          </div>

          <div className="map-card">
            <MapIllustration settings={s} />
          </div>

          <div className="address-card">
            <h2>Address</h2>
            <p>
              {s.company_name}
              <br />
              {s.address_line1}
              <br />
              {s.address_line2}
              <br />
              {s.address_line3}
            </p>
            <a className="btn btn--outline-light btn--sm" href={s.google_maps_url} target="_blank" rel="noreferrer">
              View on Google Maps
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Enquiry form ---------- */}
      <section className="section section--flush-top" id="enquiry">
        <div className="container">
          <SectionHeader eyebrow={cp.form_eyebrow} title={cp.form_title} side={cp.form_text} />
          <div className="enquiry-wrap">
            <EnquiryAside />
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}

function ContactRow({ icon, label, children, green = false }) {
  return (
    <li className="connect__row">
      <span className={`connect__icon ${green ? "connect__icon--green" : ""}`}>
        {icon === "whatsapp" ? <WhatsAppIcon size={18} /> : <Icon name={icon} size={17} />}
      </span>
      <span>
        <small>{label}</small>
        {children}
      </span>
    </li>
  );
}

/** Stylised map (matches the design) with a bouncing pin and pulsing ripple. */
function MapIllustration({ settings: s }) {
  return (
    <div className="map">
      <svg className="map__roads" viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g fill="none" stroke="#fff" strokeLinecap="round">
          <path className="map__road map__road--main" d="M-10 150 L180 120 L420 60" strokeWidth="14" />
          <path className="map__road" d="M60 -10 L120 240" strokeWidth="9" />
          <path className="map__road" d="M250 -10 L300 240" strokeWidth="9" />
          <path className="map__road" d="M-10 60 L420 100" strokeWidth="6" />
          <path className="map__road" d="M140 -10 L40 240" strokeWidth="5" />
          <path className="map__road" d="M330 -10 L380 240" strokeWidth="5" />
          <path className="map__road" d="M-10 200 L420 170" strokeWidth="6" />
        </g>
      </svg>
      <span className="map__ripple" />
      <span className="map__ripple map__ripple--2" />
      <span className="map__pin" />
      <div className="map__popup">
        <strong>{s.company_name}</strong>
        <span>{s.map_label}</span>
        <a href={s.google_maps_url} target="_blank" rel="noreferrer">
          Open in Google Maps
        </a>
      </div>
    </div>
  );
}

/* ================= ENQUIRY: LEFT PANEL ================= */
function EnquiryAside() {
  const { settings: s, process_steps, cta } = useSiteData();
  return (
    <aside className="enquiry-aside">
      <p className="eyebrow eyebrow--light">
        <span className="eyebrow__slash">/</span>
        {cta.eyebrow}
      </p>
      <h3>What happens after you send?</h3>
      <ol className="enquiry-steps">
        {process_steps.map((st) => (
          <li key={st.id}>
            <span className="enquiry-steps__num">{st.number}</span>
            <div>
              <strong>{st.title}</strong>
              <span>{st.text}</span>
            </div>
          </li>
        ))}
      </ol>
      <div className="enquiry-aside__actions">
        <a className="btn btn--white btn--sm" href={telLink(s.mobile)}>
          <Icon name="phone" size={15} /> Call {s.mobile_display}
        </a>
        <a className="btn btn--outline-light btn--sm" href={`mailto:${s.email}`}>
          <Icon name="mail" size={15} /> Email us
        </a>
      </div>
    </aside>
  );
}

/* ================= ENQUIRY FORM ================= */
const EMPTY = { name: "", phone: "", location: "", fencing_type: "", length: "", message: "" };

function EnquiryForm() {
  const { settings: s, services } = useSiteData();
  const [params] = useSearchParams();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [errorInfo, setErrorInfo] = useState({ code: "", details: null });

  // pre-select fencing type when coming from a service "Enquire" button
  useEffect(() => {
    const slug = params.get("service");
    const found = services.find((x) => x.slug === slug);
    if (found) setForm((f) => ({ ...f, fencing_type: found.title }));
  }, [params, services]);

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (!form.name.trim()) er.name = "Please enter your name";
    if (!/^[+\d][\d\s-]{9,14}$/.test(form.phone.trim())) er.phone = "Enter a valid phone number";
    if (!form.location.trim()) er.location = "Please enter site location";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  // Submit: saves the customer's details to the admin panel (Enquiries)
  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    try {
      await submitEnquiry(form);
      setStatus("sent");
      setForm(EMPTY);
      setTimeout(() => setStatus("idle"), 8000);
    } catch (err) {
      setErrorInfo({ code: err.message, details: err.details });
      setStatus("error"); // keep what the customer typed
    }
  };

  return (
    <form className="enquiry" onSubmit={onSubmit} noValidate>
      <div className="enquiry__head">
        <h3>Enquiry details</h3>
        <p>
          Fields marked <b>*</b> are required
        </p>
      </div>

      <Field icon="user" error={errors.name}>
        <input value={form.name} onChange={set("name")} placeholder=" " id="f-name" autoComplete="name" />
        <label htmlFor="f-name">
          Your Name <i>*</i>
        </label>
      </Field>
      <Field icon="phone" error={errors.phone}>
        <input value={form.phone} onChange={set("phone")} placeholder=" " id="f-phone" inputMode="tel" autoComplete="tel" />
        <label htmlFor="f-phone">
          Phone Number <i>*</i>
        </label>
      </Field>
      <Field icon="pin" error={errors.location}>
        <input value={form.location} onChange={set("location")} placeholder=" " id="f-loc" />
        <label htmlFor="f-loc">
          Site Location / District <i>*</i>
        </label>
      </Field>
      <Field icon="fence" select>
        <select value={form.fencing_type} onChange={set("fencing_type")} id="f-type" className={form.fencing_type ? "has-value" : ""}>
          <option value="" />
          {services.map((sv) => (
            <option key={sv.id} value={sv.title}>
              {sv.title}
            </option>
          ))}
          <option value="Other / Not sure">Other / Not sure</option>
        </select>
        <label htmlFor="f-type">Fencing Type</label>
        <Icon name="chevronDown" size={18} className="field__chev" />
      </Field>
      <Field icon="ruler" wide>
        <input value={form.length} onChange={set("length")} placeholder=" " id="f-len" />
        <label htmlFor="f-len">Approx. length (running metres or feet)</label>
      </Field>
      <Field icon="message" wide>
        <textarea value={form.message} onChange={set("message")} placeholder=" " id="f-msg" rows={4} />
        <label htmlFor="f-msg">Message</label>
      </Field>

      {status === "sent" && (
        <div className="enquiry__ok" role="status">
          <Icon name="check" size={18} />
          Thank you! Your enquiry has been received. We'll call you back soon.
        </div>
      )}

      {status === "error" && (
        <div className="enquiry__error" role="alert">
          <Icon name="alert" size={18} />
          <div>
            {errorInfo.code === "TOO_MANY"
              ? "You have sent many enquiries in the last hour. Please try again later or call " + s.mobile_display + "."
              : "Sorry, we couldn't send your enquiry right now. Please try again or call " + s.mobile_display + "."}
            {/* technical reason — only shown while developing (npm run dev) */}
            {import.meta.env.DEV && <DevHint info={errorInfo} />}
          </div>
        </div>
      )}

      <div className="enquiry__foot">
        <span className="enquiry__note">
          <Icon name="shield" size={15} /> Your details are only used to contact you.
        </span>
        <button type="submit" className="btn enquiry__submit enquiry__submit--save" disabled={status === "sending"}>
          <Icon name="check" size={18} />
          {status === "sending" ? "Submitting…" : "Submit Enquiry"}
        </button>
      </div>
    </form>
  );
}

/** Explains the error to the developer (never shown on the live site). */
function DevHint({ info }) {
  const hints = {
    NOT_CONNECTED:
      "Website is NOT connected to the backend. Create frontend/.env with VITE_API_URL=http://127.0.0.1:8000/api, then stop and restart npm run dev.",
    BACKEND_DOWN: `Cannot reach the backend at ${API_URL}. Start it: cd backend → venv\\Scripts\\activate → python manage.py runserver`,
    TOO_MANY: "Backend spam limit reached (10 per hour). Raise it in backend/config/settings.py while testing.",
    INVALID: "Backend rejected the data: " + JSON.stringify(info.details),
  };
  return (
    <small className="enquiry__devhint">
      Developer note: {hints[info.code] || info.code}
    </small>
  );
}

function Field({ children, icon, error, wide = false, select = false }) {
  return (
    <div className={`field ${wide ? "field--wide" : ""} ${select ? "field--select" : ""} ${error ? "has-error" : ""}`}>
      {icon && <Icon name={icon} size={18} className="field__icon" />}
      {children}
      {error && (
        <span className="field__err">
          <Icon name="alert" size={13} /> {error}
        </span>
      )}
    </div>
  );
}