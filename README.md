# ONEIRO GROUP OF CONCERNS — Corporate Website

Kerala's complete mobility, travel, automotive, logistics & tourism ecosystem.
A premium single-page corporate website presenting all 13 business divisions under one brand.

## Tech Stack

- **React 18** + **Vite** + **TypeScript**
- **Tailwind CSS** (custom corporate theme)
- **Framer Motion** (scroll reveals, counters, micro-interactions)
- **SwiperJS** (fleet & testimonials carousels)
- **React Hook Form** (validated enquiry form)
- **Lucide React** (icons)

## Getting Started

```bash
npm install
npm run dev        # start dev server
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

## Project Structure

```
src/
├── components/     # Navbar, Hero, About, Divisions, WhyChoose, Process,
│                   # Stats, Coverage, Fleet, Testimonials, FAQ, Contact,
│                   # Footer, FloatingButtons, Marquee, SectionHeading
├── data/
│   ├── site.ts        # contact numbers, WhatsApp helpers, nav links
│   ├── divisions.ts   # all 13 business divisions (edit content here)
│   └── motion.ts      # shared Framer Motion variants
├── App.tsx
├── main.tsx
└── index.css       # Tailwind layers + reusable component classes
public/assets/logo.png
```

## Editing Content

- **Phone / WhatsApp numbers** → `src/data/site.ts` (`CONTACT`). The WhatsApp
  floating button, enquiry form and all "Book" CTAs deep-link to `CONTACT.whatsapp`.
- **Business divisions** (title, services, images, CTA) → `src/data/divisions.ts`.
- **Brand colours / fonts / shadows** → `tailwind.config.js`.
- **Logo** → replace `public/assets/logo.png`.

## Features

- Cinematic full-screen hero with background video + poster fallback
- Sticky glass navbar, floating WhatsApp + call buttons
- 13 premium division cards, each with its own WhatsApp booking link
- Animated statistics counters, Kerala coverage map, fleet carousel
- Testimonials slider, accordion FAQ, validated contact form (sends to WhatsApp)
- Fully responsive (mobile / tablet / desktop), SEO meta tags, Open Graph

> **Note:** All CTAs currently route to the founder's WhatsApp number
> (`+91 7306844861`). To route each division to a different number, pass a
> second argument to `waLink(message, number)` in `src/data/divisions.ts` usage.
