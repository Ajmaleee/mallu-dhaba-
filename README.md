# Mallu Dhaba — Restaurant Website

A cinematic, scroll-animated restaurant website built with React + Vite + Framer Motion.

## Concept

Mallu Dhaba plays on the tension between two worlds: Kerala roadside dhaba
grit and Arabian Gulf mandhi/shawarma opulence. The visual system (charcoal,
hammered copper, turmeric gold, chalk-paper menu "chits") and the signature
rotating copper-platter hero are built from that idea rather than a generic
"luxury restaurant" template.

## Run it locally

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # production build -> dist/
    npm run preview   # preview the production build

## What's included

- Cinematic hero with a scroll-driven, rotating CSS platter, parallax and rising steam
- Sticky nav, scrolling ticker
- Tabbed menu ("The Board") across all requested categories, styled as order chits
- Story section with an animated shawarma-spit signature graphic
- Testimonials + trust strip
- Abstract gallery grid
- A working reservation form (client-side, confirms on submit)
- Locations/contact with WhatsApp + call links
- Footer with policy links and payment method badges

## What still needs a backend

This is a front-end build. To go live you still need:
- Real online ordering/cart + checkout flow
- Payment gateway integration (Razorpay etc.) — never hardcode API keys in the frontend
- Reservation persistence (email/SMS confirmation, database)
- Real food/interior photography (the hero/gallery use stylised CSS graphics
  on purpose, to stay distinctive and avoid stock-photo licensing issues)
- A CMS or data file for live menu pricing

## Stack

- React 19 + Vite
- Framer Motion for scroll/hover animation
- Plain CSS with a token system (see src/index.css) for full design control
