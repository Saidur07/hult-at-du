# EF Hult Prize at University of Dhaka — 2026–27

Official campus landing page for **EF Hult Prize at University of Dhaka (2026–27)** built with Next.js App Router, React 19, TypeScript (strict), Tailwind CSS v4, GSAP 3, Lenis, Framer Motion, React Three Fiber, and Embla Carousel.

---

## Run Instructions

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Type-check & lint
pnpm typecheck
pnpm lint

# Production build & start
pnpm build
pnpm start
```

---

## Environment Variables

| Variable | Description | Default / Fallback |
| --- | --- | --- |
| `NEXT_PUBLIC_TICKIFY_URL` | External Tickify registration URL used on all registration CTAs. | `#register` |

Create a `.env.local` file at the project root to set it:

```env
NEXT_PUBLIC_TICKIFY_URL=https://tickify.live/your-event-slug
```

---

## Assets to Replace

The following assets are either placeholders or optional media slots that should be replaced with final production files before launch:

| Path | Type | Status | Notes |
| --- | --- | --- | --- |
| `public/logos/ef-hult-prize.png` | Logo | Supplied | Main EF Hult Prize logo used in Navbar, Hero Ticket, Handbook, Final CTA, and Footer. |
| `public/logos/ef-hult-prize-white.png` | White Logo | Generated | Transparent white knockout version of `ef-hult-prize.png` used on the deep indigo SSR Preloader. |
| `src/app/icon.png` | App Icon (512×512) | Generated | Padded white-backed PNG icon generated from `ef-hult-prize.png`. |
| `src/app/apple-icon.png` | Apple Touch Icon (180×180) | Generated | Padded white-backed PNG icon for iOS home screen. |
| `src/app/favicon.ico` | Favicon (16/32/48) | Generated | Multi-resolution ICO generated from `ef-hult-prize.png`. |
| `public/images/og-card.png` | OG / Twitter Card (1200×630) | Generated | Social sharing preview card with logo and headline. |
| `public/images/image_1.png` | Image | Supplied | Hero depth layer / building silhouette. |
| `public/images/image_2.png` | Image | Supplied | Handbook section background ("Call for Volunteers"). |
| `public/images/promo_poster.jpg` | Image | Extracted | Extracted from `code.html` for Hero sky & Promo Video poster. |
| `public/images/round_registration.jpg` | Image | Missing (Placeholder) | Replace with Registration round scene photo (1280×720). |
| `public/images/round_campus.jpg` | Image | Missing (Placeholder) | Replace with Senate Bhaban / Campus Round photo (1280×720). |
| `public/images/curzon_nationals.jpg` | Image | Missing (Placeholder) | Replace with Curzon Hall Nationals photo (1280×720). |
| `public/images/round_london.jpg` | Image | Missing (Placeholder) | Replace with Global Accelerator London photo (1280×720). |
| `public/images/round_finals.jpg` | Image | Missing (Placeholder) | Replace with Global Finals stage photo (1280×720). |
| `public/images/coord_finance.jpg` | Portrait | Missing (Placeholder) | Replace with Finance & Partnerships portrait (640×800). |
| `public/images/coord_publications.jpg` | Portrait | Missing (Placeholder) | Replace with Publications portrait (640×800). |
| `public/images/coord_comms.jpg` | Portrait | Missing (Placeholder) | Replace with Communication & Outreach portrait (640×800). |
| `public/images/coord_strategy.jpg` | Portrait | Missing (Placeholder) | Replace with Strategy portrait (640×800). |
| `public/images/coord_creative.jpg` | Portrait | Missing (Placeholder) | Replace with Creative & IT portrait (640×800). |
| `public/images/coord_docs.jpg` | Portrait | Missing (Placeholder) | Replace with Documentation portrait (640×800). |
| `public/images/coord_events.jpg` | Portrait | Missing (Placeholder) | Replace with Event Management & Logistics portrait (640×800). |
| `public/video/promo.mp4` | Video | Missing (Optional) | Add campus launch film and set `hasVideoAsset: true` in `src/data/site.ts`. |
| `public/audio/tear.mp3` | Audio | Missing (Optional) | Optional paper tear sound effect for Final CTA ticket stub. |
| Sponsor logos (`src/data/sponsors.ts`) | Logos | Text fallback | Add `logoPath` entries under `public/images/` if SVG/PNG sponsor logos are supplied. |

---

## Placeholders Needing Real Content

All editable copy and placeholders are centralized in `src/data/`:

- `src/data/site.ts`: `PROMO_YOUTUBE_URL` (currently set to `https://www.youtube.com/watch?v=0NKzlMFG_Ho` — **replace with your campus film URL**; parser in `src/lib/youtube.ts` accepts `watch?v=`, `youtu.be/`, `embed/`, `shorts/`, and raw 11-char IDs).
- `src/data/rounds.ts`: `[TEAMS]` team counts per round, and **ISO target dates** (`2026-11-30`, `2026-12-28`, `2027-02-15`, `2027-06-10`, `2027-09-15` — **to be confirmed**).
- `src/data/prizes.ts`: `[PRIZE AMOUNT]` and `[OTHER BENEFITS]` for Champion, First runner-up, and Second runner-up.
- `src/data/wings.ts` & `src/data/members.ts`: `[MEMBER COUNT]` per wing and `[NAME]` entries across the 105-member organizing committee roster.

---

## Assumptions

1. **Next.js 16.5.3 Compatibility**: The workspace was initialized with Next.js 16.5.3 (`cacheComponents` and `@tailwindcss/turbopack` enabled in `next.config.ts`). All App Router conventions (`src/app/`) and React 19 ESLint rules (`react-hooks/set-state-in-effect`) were respected without downgrading Next.js.
2. **Hero Depth Layers**: Separate sky/building/foreground PNG cutouts were not provided in `stitch_hult_prize_du_editorial_landing_design`, so the 3-layer Hero depth illusion is constructed from `promo_poster.jpg` and `image_1.png` using CSS linear-gradient masks and independent pointer/tilt/scroll parallax transforms.
3. **Promo Video Player Root Cause & Fix**: Custom glass control buttons calling the YouTube IFrame API raced player readiness, and ancestor `clip-path`/`transform` blocked fullscreen inside the section frame. Rebuilt cleanly in `PromoVideo.tsx` and `VideoLightbox.tsx`: removed the custom control bar, used a muted/looped `youtube-nocookie.com` preview with `pointer-events: none`, and rendered the lightbox via `createPortal(..., document.body)` with `data-lenis-prevent` and YouTube's native controls (`allow="autoplay; fullscreen; picture-in-picture; encrypted-media"`, `allowFullScreen`).
4. **Main Logo & `"Hult at DU"` Font**: Used `ef-hult-prize.png` across Navbar, Hero Ticket, Handbook, Final CTA, Footer, favicons, and OG/Twitter cards, and `ef-hult-prize-white.png` on the deep indigo (`#1B1B6B`) SSR preloader. `"Hult at DU"` uses **`Hanken Grotesk` Bold (700)** (matching Navbar links and Register button).
5. **Journey Bug Root Cause & Fix**: Rebuilt from scratch in `JourneySection.tsx` (deleted old `Journey.tsx`). Root causes: GSAP `pin: true` conflicted with Lenis, initial `opacity: 0` states hid text, `overflow-x: hidden` breaks `position: sticky`, and `Math.floor(p * 5)` conflicted with quarter-based `snapTo: [0, 0.25, 0.5, 0.75, 1]`. Now uses a `500svh` outer wrapper (`500dvh` minHeight), `position: sticky; top: 0; height: 100svh; overflow: clip` inner grid, one unpinned scrubbed `ScrollTrigger` with `Math.round(p * 4)`, `opacity: 1` HTML defaults, and `vw`+`svh` `clamp()`.
6. **SSR Preloader**: Rendered directly in `src/app/layout.tsx` with inline critical CSS (`#1B1B6B` indigo, 72px structural grid, fine film grain, white EF Hult Prize logo, tabular `000%`–`100%` counter, `#F0359C` progress bar with `#2EE6F5` highlight, hot pink upward wipe curtain) so it appears on byte 0 with zero flash, locks scroll, runs on every full load, and starts Lenis only after exit.
7. **Handbook Centering & Paper Root Cause & Fix**: Two root causes found: (a) `<PerfEdge />` was a direct row-flex child of `<section class="flex items-center">`, pushing the whole book container ~196px right — fixed with `flex-col items-center justify-center`; (b) `St.PageFlip` shifts the single closed cover onto the right half of the 2-page spread — fixed with exact `translateX(-pageW / 2)` pixel shifting (closed), `0` (open), and `+pageW / 2` (back cover). Pages use explicit `.handbook-paper-left` / `.handbook-paper-right` opaque `#F6F1E7` / `#FAF6EE` rules with grain in `globals.css`.
8. **Custom Scrollbar & Team Wall**: Hidden native scrollbar in `globals.css` with `CustomScrollbar.tsx` (2px top reading hairline + draggable 6px pink thumb + section label tooltip, hidden on touch). `Team.tsx` Everyone view includes idle auto-drift, hover 1.25× scale, name search field, wing filter chips with GSAP Flip, and `"105 people, 7 wings"` count-up header.
5. **Globe Land Mask**: `src/components/three/Globe.tsx` uses a procedural continental bounding mask over a 2,200-point Fibonacci sphere to avoid external texture network dependencies and keep bundle/load fast.
6. **Prettier & Formatting**: Prettier configuration is included at `.prettierrc`.
