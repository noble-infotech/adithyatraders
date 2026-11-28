/**
 * API layer. Set VITE_API_URL in frontend/.env, e.g.
 *   VITE_API_URL=http://127.0.0.1:8000/api
 * Leave it empty to run the frontend on bundled data only.
 */
export const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

export async function fetchSiteContent() {
  if (!API_URL) return null;
  const res = await fetch(`${API_URL}/site-content/`);
  if (!res.ok) throw new Error(`API error ${res.status}`);
  return res.json();
}

/**
 * Saves the enquiry in the database (admin panel → Enquiries).
 * Throws an Error whose message tells what went wrong:
 *   NOT_CONNECTED – VITE_API_URL is not set in frontend/.env
 *   BACKEND_DOWN  – the Django server is not running / not reachable
 *   TOO_MANY      – too many enquiries from this device (spam protection)
 *   INVALID       – the backend rejected a field (err.details has the reasons)
 */
export async function submitEnquiry(payload) {
  if (!API_URL) throw new Error("NOT_CONNECTED");

  let res;
  try {
    res = await fetch(`${API_URL}/enquiries/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error("BACKEND_DOWN");
  }

  if (res.status === 429) throw new Error("TOO_MANY");
  if (!res.ok) {
    const err = new Error("INVALID");
    err.details = await res.json().catch(() => ({}));
    throw err;
  }
  return { saved: true, ...(await res.json()) };
}

/** Builds a WhatsApp click-to-chat link with a pre-filled message. */
export function whatsappLink(number, message = "") {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${number}${text}`;
}

export const telLink = (phone) => `tel:${phone.replace(/\s+/g, "")}`;