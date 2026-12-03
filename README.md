# Aurelia Estates — Luxury Real Estate Agency Landing Page

A responsive, editorial-grade real estate agency landing page built with **HTML5**, **CSS3**, **Vanilla JavaScript**, **GSAP 3.15.1 + ScrollTrigger**, and **Lenis 1.3.29 Smooth Scroll**.

## Overview

Aurelia Estates is a modern architectural real estate showcase designed for luxury property discovery, private advisory consultations, and cross-border portfolio representation.

### Key Features

- **13 Complete Editorial Sections**:
  1. Sticky transparent-to-blurred glass Navigation Bar with favorites counter & animated mobile drawer
  2. Full-screen Hero with parallax villa imagery, GSAP text-mask reveal, dual CTAs, scroll indicator, and live property search
  3. About Agency section with clip-path architectural reveal, mission/vision pillars, and Agency Dossier modal
  4. Featured Properties portfolio (8 curated residences across Villas, Apartments, Houses, and Commercial) with category tabs, hero search integration, `localStorage` Favorites shortlist, and Property Details modal
  5. Six bespoke Real Estate Services cards with Font Awesome icons
  6. Viewport-triggered GSAP Statistics Counter (`500+`, `350+`, `15+`, `25+`)
  7. Why Choose Us editorial split layout with 6 value pillars
  8. Signature Featured Property Showcase (`Villa Thalassa Cliffside`) with scroll parallax
  9. Interactive Client Testimonials slider with GSAP transitions, prev/next controls, and pagination dots
  10. Consultation Plans (`Basic Consultation`, `Premium Consultation`, `Investment Advisory`) wired to pre-fill the inquiry form
  11. Accessible FAQ Accordion (`aria-expanded`, `aria-controls`)
  12. Client-side validated Contact Form (with transparent static-preview handling)
  13. Dark Editorial Footer with category quick-jumps, newsletter validation, and Back-to-Top Lenis scroll

## Technology Stack

- **Markup & Styling**: Semantic HTML5, modular CSS3 (`style.css`, `animations.css`, `responsive.css`)
- **Typography**: Google Fonts (`Cormorant Garamond` + `Manrope`)
- **Icons**: Font Awesome 6.5.2 & custom SVG brand mark
- **Animation Engine**: GSAP `3.15.1` + ScrollTrigger (`gsap.matchMedia()` & `prefers-reduced-motion`)
- **Smooth Scrolling**: Lenis `1.3.29` synchronized with `gsap.ticker` and `ScrollTrigger.update`

## Folder Structure

```text
├── index.html
├── README.md
├── favicon.ico
├── .gitignore
├── assets/
│   ├── icons/
│   │   └── brand-mark.svg
│   └── images/
└── css/
    ├── style.css
    ├── animations.css
    └── responsive.css
└── js/
    ├── main.js
    ├── scroll.js
    ├── animations.js
    └── interactions.js
```

## Responsive Breakpoints

- **Mobile**: `0px – 480px` (single-column stack, drawer menu, full-width CTAs, simplified animations)
- **Tablet**: `481px – 768px` (2-column grids where balanced, tablet search layout)
- **Laptop**: `769px – 1279px` (2-column property/service grids, compact nav spacing)
- **Large Desktop**: `1280px+` (wide architectural composition, 3-column property/service/plan grids)

## Form Behavior Note

This project is a static frontend application with no backend server configured by default. The Contact and Newsletter forms perform full client-side validation and display an explicit local preview confirmation without claiming external email delivery. To connect a live backend, replace the submit handler in `js/interactions.js` with your API or form provider endpoint.

## Image Sources

Curated architectural and portrait photography sourced from open-licensed collections (Wikimedia Commons, Rawpixel CC0, StockSnap via Openverse) and bespoke architectural renders stored locally in `assets/images/`.

## Local Preview

Serve the directory with any static HTTP server:

```bash
npx serve .
```
