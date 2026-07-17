# RunwayRent — Car Rental Frontend

A React (Vite) + Tailwind CSS frontend for a premium airport & city car rental business, built from
the provided spec. Every booking action opens WhatsApp with a pre-filled message — no backend required.

## Quick start

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
```

## Before you launch

1. **Set your WhatsApp number** in `src/utils/whatsapp.js` — replace `923001234567` with your real
   business number in international format (no `+`, no leading zero).
2. **Swap the placeholder content** in `src/data/*.js` (cars, cities, services, deals, testimonials,
   FAQs) with your real fleet and copy.
3. **Replace the map placeholders** on the Contact and City Detail pages with a real Google Maps embed
   or your preferred maps provider.
4. Cars are illustrated with a flat vector `CarGlyph` component (no stock photography, so there are
   no licensing concerns) — swap in real photography per car by editing `CarCard.jsx` and
   `CarDetails.jsx` if you'd prefer photos.

## Structure

```
src/
├── assets/            images, icons, logos (empty, ready for your files)
├── components/        Navbar, Footer, CarCard, LocationCard, ServiceCard,
│                       TestimonialCard, SearchBox, CTASection, WhatsAppButton, CarGlyph, PageHero
├── pages/              Home, Fleet, CarDetails, Locations, CityDetails, Services,
│                       ServiceDetails, Deals, About, Contact, FAQ, BookingGuide,
│                       PrivacyPolicy, Terms, CancellationPolicy, NotFound
├── data/               cars.js, cities.js, services.js, deals.js, testimonials.js, faqs.js
├── routes/             ScrollToTop.jsx
├── utils/              whatsapp.js (wa.me link builders)
└── App.jsx             routes + layout
```

## Tech stack

React 19 (Vite), React Router DOM, Tailwind CSS v4, React Icons, Framer Motion, React Hook Form,
Swiper (installed, ready for a testimonial/gallery slider), Axios (installed for future backend work).

## Design system

- **Colors:** runway blue `#1856DB` (primary), ink navy `#0B1F3A` (headings/footer), sky `#EAF1FF`
  (soft section backgrounds), gold `#F2A93B` (small accent), white base.
- **Type:** Space Grotesk (headings), Inter (body), IBM Plex Mono (prices/stats).
- **Signature motif:** a dashed "runway centerline" divider (`.runway-line` in `index.css`) used as a
  section divider, echoing the airport-pickup positioning.

## Deploying

`npm run build` outputs a static site in `dist/` — deploy it to Vercel, Netlify, GitHub Pages, or any
static host. No backend is required for the current WhatsApp-only booking flow.
