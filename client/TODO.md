# InterviewIQ UI Redesign — Implementation Plan

Based on `DESIGN.md` design system.

---

## Phase 0 — Design System Foundation ✅

- [x] **0.1** `src/index.css` — Add Tailwind v4 `@theme` block with all design tokens
- [x] **0.2** `src/components/ui/Button.tsx` — Full rebuild: variants, sizes, icons, loading, className merge
- [x] **0.3** `src/components/ui/Card.tsx` — Full rebuild: variants, icon slot, hover effects, className merge

---

## Phase 1 — Landing Page Redesign

- [ ] **1.1** `src/components/layout/Navbar.tsx` — Sticky, glassmorphic, nav links, mobile hamburger
- [ ] **1.2** `src/components/layout/Hero.tsx` — Gradient title, animated badge, entrance animations
- [ ] **1.3** `src/components/layout/Features.tsx` — Icon+Card, gradient borders, stagger animation
- [ ] **1.4** `src/components/layout/HowItWorks.tsx` — Step connectors, gradient badges, slide-in
- [ ] **1.5** `src/components/layout/Stats.tsx` — Animated counters, gradient numbers, glassmorphic cards
- [ ] **1.6** `src/components/layout/Testimonials.tsx` — Avatar circles, star ratings, staggered entrance
- [ ] **1.7** **NEW** `src/components/layout/CTA.tsx` — Gradient card, dual CTAs, glassmorphic
- [ ] **1.8** **NEW** `src/components/layout/Footer.tsx` — 4-column, brand, links, social icons
- [ ] **1.9** `src/pages/Landing/Landing.tsx` — Wrap sections, add CTA + Footer

---

## Phase 2 — Dashboard & Profile Redesign

- [ ] **2.1** `src/components/dashboard/DashboardSidebar.tsx` — Collapsed tooltips, active indicator, smoother
- [ ] **2.2** `src/components/dashboard/DashboardNavbar.tsx` — Search bar, notification badge, glass menu
- [ ] **2.3** `src/components/dashboard/StatCard.tsx` — Gradient icons, count-up, hover scale
- [ ] **2.4** `src/components/dashboard/QuickActionCard.tsx` — Icon shift, arrow animation
- [ ] **2.5** **User Profile page** — Suthraya-inspired profile layout
- [ ] **2.6** **Career Hub preview** — Dashboard integration

---

## Completion

- [ ] **Final** — Build test (`npm run build`) — zero errors
