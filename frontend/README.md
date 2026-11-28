# Adhithya Enterprises — Frontend (React + Vite, plain CSS)

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Styles: two files only

| File | What's inside |
|---|---|
| `src/styles/style.css` | Everything visual: colour tokens, base, buttons, top bar, navbar, footer, every component and every page (sections are labelled with comment headers) |
| `src/styles/animations.css` | All `@keyframes`, page transition, reduced-motion support |

Both are imported once in `src/main.jsx`. Change brand colours in the `:root` block at the top of `style.css`.

## Animations included

No scroll-triggered effects: all content is visible as soon as the page loads.

- Preloader (logo and loading bar, first visit only) and a fade between pages
- Hero intro on page load: title slides up word by word, image unmasks with a slow zoom, stats count up
- Inner page banners: title slides in, background slowly zooms
- Navbar (normal, not sticky): pill slides to the hovered link, animated mobile menu
- Hover effects: image zoom, card lift, liquid-fill buttons, arrow swipe, icon rotate, line grow
- Industries slider (buttons, drag, progress bar), client-logo marquee
- Contact map: bouncing pin with a pulsing ripple, floating-label form, shake on error
- Pulsing WhatsApp button, back-to-top button with a scroll-progress ring, top progress bar
- Everything turns off automatically when the user has "reduce motion" enabled

## Content / backend

All text, contact details and images come from `src/data/siteData.js`.
Its shape is exactly what the Django API will return from `GET /api/site-content/`.

To connect the backend, copy `.env.example` to `.env` and set:

```
VITE_API_URL=http://127.0.0.1:8000/api
```

Nothing else changes. The contact form opens WhatsApp with the details filled in and,
when the API is connected, also saves the enquiry with `POST /api/enquiries/`.

## Folder structure

```
src/
  api/client.js              API calls + WhatsApp/phone link helpers
  context/SiteDataContext    provides site data to every component
  data/siteData.js           default content (same shape as the API)
  hooks/                     useInView, useCountUp, useParallax, useScrolled
  utils/text.js              heading line-splitting helper
  components/
    layout/                  TopBar, Navbar, Footer, FloatingButtons, Preloader, Layout
    common/                  Heading, SectionHeader, PageHero, CTABanner, ClientLogos, Icon
    cards/Cards.jsx          ServiceTile, ServiceCard, IndustryCard, FeatureLine, IconCard,
                             ProcessCard, SiteChip, InfoCard, ArrowLink
  pages/                     Home, About, Services, Contact, NotFound
  styles/                    style.css, animations.css
public/images/               photos and logo cropped from the design PDF
```

Note: the images were cropped from the design PDF, so the page-banner photos are
lower resolution. Replace them with the original photos (later from the admin panel).
