# MAISON NOIRE — Luxury Perfume Showcase

A frontend-only product showcase website for **MAISON NOIRE**, a luxury niche perfume brand. Built as a technical assignment demonstrating clean, premium, responsive UI design with React.js.

## Brand Concept

**MAISON NOIRE** (*"Where Darkness Meets Desire"*) is a fictional Parisian niche perfume house with a dark, moody, sophisticated aesthetic. The brand identity draws inspiration from luxury houses like Tom Ford and Byredo — emphasizing mystery, craftsmanship, and rare ingredients.

## Tech Stack & Rationale

| Technology | Why |
|---|---|
| **React 19** | Component-based architecture, great for reusable UI elements |
| **Vite** | Blazing-fast dev server with HMR — ideal for rapid frontend development |
| **TailwindCSS v4** | Utility-first CSS with the new `@theme` system for consistent design tokens |
| **React Router v7** | Client-side routing for SPA navigation between pages |

No additional UI libraries or component frameworks — everything is hand-crafted for full design control.

## Setup Instructions

```bash
# Clone the repository
git clone <repo-url>
cd <repo-directory>

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`.

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Design Decisions

### Typography
- **Heading Font**: [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) — a transitional serif with elegant contrast, used for all headings and brand elements. Conveys luxury and heritage.
- **Body Font**: [Inter](https://fonts.google.com/specimen/Inter) — a modern sans-serif optimized for screen readability. Clean and professional.

### Color Palette
| Color | Hex | Usage |
|---|---|---|
| Warm Gold | `#C9A96E` | Primary accent, CTAs, highlights |
| Near Black | `#0A0A0A` | Backgrounds, text |
| Off-White/Cream | `#F5F0EB` | Alternate backgrounds, cards |
| Muted Gray | `#6B6B6B` | Secondary text, descriptions |

Max 4 colors, defined as CSS custom properties via TailwindCSS v4's `@theme` directive. No ad-hoc colors used anywhere.

### Layout Logic
- **Landing Page**: Full-viewport hero → brand intro → editorial featured products (alternating image/text). Designed to feel like a luxury brand campaign.
- **Collection Page**: 3-column grid (desktop) / 2 (tablet) / 1 (mobile). Fixed 3:4 aspect ratio on all product images using `object-cover`.
- **Product Detail**: 50/50 image-info split on desktop, stacked on mobile. Fragrance notes displayed with tag-style chips.

### Spacing
Consistent 4px-based spacing scale used throughout via Tailwind utilities. No custom spacing values outside the system.

### Motion
- All hover transitions use `200-400ms ease` timing
- Scroll-reveal animations via custom `ScrollReveal` component (Intersection Observer)
- No bouncy or performative animations

### Imagery
All product images sourced from [Unsplash](https://unsplash.com) with a consistent dark/moody tone matching the brand aesthetic.

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Fixed nav with scroll-aware background
│   ├── Footer.jsx          # Minimal luxury footer
│   ├── ProductCard.jsx     # Reusable product grid card
│   ├── FeaturedCard.jsx    # Editorial card for landing page
│   └── ScrollReveal.jsx    # Intersection Observer animation wrapper
├── data/
│   └── products.js         # Static product data (10 perfumes)
├── pages/
│   ├── LandingPage.jsx     # Hero + brand intro + featured
│   ├── CollectionPage.jsx  # Product grid with filters/sort
│   ├── ProductDetailPage.jsx # Full product view + specs
│   └── NotFoundPage.jsx    # 404 page
├── App.jsx                 # Router configuration
├── main.jsx                # Entry point
└── index.css               # TailwindCSS config + global styles
```

## Features

- ✅ Full-viewport hero with brand identity
- ✅ Editorial featured products (distinct from grid)
- ✅ Product listing with category filter + price sort
- ✅ Responsive grid (3 / 2 / 1 columns)
- ✅ Product detail with fragrance notes (top/heart/base)
- ✅ Graceful error handling for invalid product IDs
- ✅ Scroll-reveal animations
- ✅ Fully responsive (desktop, tablet, mobile)
- ✅ Custom scrollbar styling
- ✅ Mobile navigation with animated hamburger

## Known Limitations & Trade-offs

- **No backend**: All data is hardcoded. In production, this would be fetched from an API.
- **Images from Unsplash**: Product images are generic perfume photos. A real brand would use proprietary product photography.
- **No cart/checkout**: This is a product showcase only, not an e-commerce platform.
- **No image optimization**: Images are loaded directly from Unsplash CDN. In production, we would use optimized, self-hosted images with lazy loading and srcset.
- **Client-side routing only**: No server-side rendering. Direct URL access to routes requires server configuration for SPA fallback.
