# InterviewIQ Design System

> A premium SaaS design system inspired by Apple, Linear, Vercel, and Hackculture.
> Dark theme, minimal animations, clean typography, and consistent spacing.

---

## 1. Color Tokens

### Neutral Palette

| Token                    | Value                    | Usage                        |
| ------------------------ | ------------------------ | ---------------------------- |
| `--color-bg-primary`     | `#0b0f19` (slate-950)    | Page backgrounds             |
| `--color-bg-secondary`   | `#0f172a` (slate-900)    | Section backgrounds, cards   |
| `--color-bg-tertiary`    | `#1e293b` (slate-800)    | Elevated cards, hover states |
| `--color-bg-elevated`    | `#334155` (slate-700)    | Active states, inputs        |
| `--color-border-subtle`  | `rgba(255,255,255,0.06)` | Subtle borders               |
| `--color-border-default` | `rgba(255,255,255,0.1)`  | Card borders, dividers       |
| `--color-border-hover`   | `rgba(255,255,255,0.15)` | Hover state borders          |

### Text Palette

| Token                    | Value                 | Usage                      |
| ------------------------ | --------------------- | -------------------------- |
| `--color-text-primary`   | `#f8fafc` (slate-50)  | Headings, primary copy     |
| `--color-text-secondary` | `#94a3b8` (slate-400) | Body text, descriptions    |
| `--color-text-tertiary`  | `#64748b` (slate-500) | Placeholders, muted text   |
| `--color-text-inverse`   | `#0b0f19` (slate-950) | Text on accent backgrounds |

### Accent Palette

| Token                | Value                  | Usage                             |
| -------------------- | ---------------------- | --------------------------------- |
| `--color-accent-50`  | `#eef2ff`              |                                   |
| `--color-accent-100` | `#e0e7ff`              |                                   |
| `--color-accent-400` | `#818cf8` (indigo-400) | Primary accent, links, icons      |
| `--color-accent-500` | `#6366f1` (indigo-500) | Button backgrounds, active states |
| `--color-accent-600` | `#4f46e5` (indigo-600) | Button hover, focus rings         |
| `--color-accent-700` | `#4338ca` (indigo-700) | Pressed states                    |

### Semantic Colors

| Token             | Value                   | Usage                       |
| ----------------- | ----------------------- | --------------------------- |
| `--color-success` | `#34d399` (emerald-400) | Success states, verified    |
| `--color-warning` | `#fbbf24` (amber-400)   | Warnings, alerts            |
| `--color-error`   | `#f87171` (red-400)     | Errors, destructive actions |
| `--color-info`    | `#60a5fa` (blue-400)    | Info banners                |

### Interaction & Overlay Tokens

| Token               | Value                    | Usage                          |
| ------------------- | ------------------------ | ------------------------------ |
| `--color-hover-bg`  | `rgba(255,255,255,0.05)` | Hover backgrounds, ghost hover |
| `--color-active-bg` | `rgba(255,255,255,0.1)`  | Active/pressed states          |
| `--color-muted`     | `#64748b` (slate-500)    | Muted text, disabled content   |
| `--color-overlay`   | `rgba(0,0,0,0.6)`        | Modal/dropdown overlays        |
| `--color-divider`   | `rgba(255,255,255,0.08)` | Dividers, separators           |

### Gradient Usage

- **Hero title**: `bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent`
- **CTA section**: `bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600`
- **Stat numbers**: `bg-gradient-to-br from-indigo-400 to-purple-400 bg-clip-text text-transparent`
- **Badge text**: `bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent`

---

## 2. Typography Scale

### Font Family

- **Primary**: System font stack (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`)
- **Mono**: `ui-monospace, SFMono-Regular, "SF Mono", Menlo, monospace`

### Font Sizes (Tailwind v4 tokens)

```
--text-display:   5rem;    /* 80px — Hero headline */
--text-hero:      3.75rem; /* 60px — Section hero */
--text-heading-1: 2.25rem; /* 36px — Page titles */
--text-heading-2: 1.875rem; /* 30px — Section titles */
--text-heading-3: 1.5rem;  /* 24px — Card titles */
--text-heading-4: 1.25rem; /* 20px — Subsection titles */
--text-body-lg:   1.125rem; /* 18px — Large body */
--text-body:      1rem;    /* 16px — Default body */
--text-body-sm:   0.875rem; /* 14px — Small body */
--text-caption:   0.75rem; /* 12px — Captions, labels */
```

### Font Weights

- `font-light` (300): Hero subtitles
- `font-normal` (400): Body text
- `font-medium` (500): Buttons, nav links
- `font-semibold` (600): Card titles, section headings
- `font-bold` (700): Page titles, hero headlines
- `font-extrabold` (800): Hero emphasis

### Line Heights

- `tight`: `1.0` — Headings
- `snug`: `1.25` — Section titles
- `normal`: `1.5` — Body text
- `relaxed`: `1.625` — Hero description

---

## 3. Spacing System

### Base Unit: 4px

| Token          | Value            | Usage                    |
| -------------- | ---------------- | ------------------------ |
| `--spacing-1`  | `0.25rem` (4px)  | Micro spacing            |
| `--spacing-2`  | `0.5rem` (8px)   | Tight gaps               |
| `--spacing-3`  | `0.75rem` (12px) | Small gaps               |
| `--spacing-4`  | `1rem` (16px)    | Default gap              |
| `--spacing-5`  | `1.25rem` (20px) |                          |
| `--spacing-6`  | `1.5rem` (24px)  | Card padding, form gaps  |
| `--spacing-8`  | `2rem` (32px)    | Section padding          |
| `--spacing-10` | `2.5rem` (40px)  |                          |
| `--spacing-12` | `3rem` (48px)    | Between sections         |
| `--spacing-16` | `4rem` (64px)    | Section vertical padding |
| `--spacing-20` | `5rem` (80px)    | Large section padding    |
| `--spacing-24` | `6rem` (96px)    | Hero section padding     |

### Section Spacing

- **Section top/bottom**: `py-20` (5rem) or `py-24` (6rem)
- **Section gap**: `gap-8` (2rem) between cards
- **Card padding**: `p-6` (1.5rem) or `p-8` (2rem)
- **Content max-width**: `max-w-7xl` (80rem / 1280px)

---

## 4. Border Radius System

| Token           | Value            | Usage                       |
| --------------- | ---------------- | --------------------------- |
| `--radius-sm`   | `0.375rem` (6px) | Badges, small elements      |
| `--radius-md`   | `0.5rem` (8px)   | Buttons, inputs             |
| `--radius-lg`   | `0.75rem` (12px) | Cards, dropdowns            |
| `--radius-xl`   | `1rem` (16px)    | Modals, larger cards        |
| `--radius-2xl`  | `1.5rem` (24px)  | Premium cards, CTA sections |
| `--radius-full` | `9999px`         | Pills, avatars, badges      |

---

## 5. Shadows

| Token                  | Value                              | Usage             |
| ---------------------- | ---------------------------------- | ----------------- |
| `--shadow-sm`          | `0 1px 2px 0 rgba(0,0,0,0.3)`      | Subtle depth      |
| `--shadow-md`          | `0 4px 6px -1px rgba(0,0,0,0.3)`   | Card default      |
| `--shadow-lg`          | `0 10px 15px -3px rgba(0,0,0,0.3)` | Elevated cards    |
| `--shadow-xl`          | `0 20px 25px -5px rgba(0,0,0,0.4)` | Modals, dropdowns |
| `--shadow-glow-indigo` | `0 0 20px rgba(99,102,241,0.15)`   | Indigo glow       |
| `--shadow-glow-purple` | `0 0 20px rgba(168,85,247,0.15)`   | Purple glow       |

---

## 6. Button Variants

### Base Styles

- `rounded-lg` (8px radius)
- `font-medium` (500 weight)
- Inline-flex with `gap-2` for icon support
- `transition-all duration-200` for smooth hover
- `cursor-pointer` always

### Variants

| Variant       | Background                                       | Hover            | Border                         | Text                  |
| ------------- | ------------------------------------------------ | ---------------- | ------------------------------ | --------------------- |
| **primary**   | `bg-accent-600`                                  | `bg-accent-500`  | —                              | `text-white`          |
| **secondary** | `bg-bg-tertiary`                                 | `bg-bg-elevated` | `border border-border-default` | `text-text-primary`   |
| **ghost**     | `transparent`                                    | `bg-hover-bg`    | —                              | `text-text-secondary` |
| **danger**    | `bg-error/10`                                    | `bg-error/20`    | `border border-error/20`       | `text-error`          |
| **gradient**  | `bg-gradient-to-r from-accent-600 to-purple-600` | `opacity-90`     | —                              | `text-white`          |

### Sizes

| Size   | Padding       | Font Size   | Icon Size |
| ------ | ------------- | ----------- | --------- |
| **sm** | `px-4 py-2`   | `text-sm`   | `w-4 h-4` |
| **md** | `px-5 py-2.5` | `text-sm`   | `w-4 h-4` |
| **lg** | `px-6 py-3`   | `text-base` | `w-5 h-5` |
| **xl** | `px-8 py-4`   | `text-base` | `w-5 h-5` |

### States

- **Loading**: Show spinner icon, disable pointer events, reduce opacity
- **Disabled**: `opacity-50 cursor-not-allowed`
- **Icon only**: Square padding, `p-2` or `p-3`, no text

---

## 7. Card Variants

### Base Styles

- `rounded-xl` (12px radius)
- `border border-white/10`
- Padding: `p-6`
- `transition-all duration-200`

### Variants

| Variant             | Background                     | Border                                                  | Hover Effect                                                                    |
| ------------------- | ------------------------------ | ------------------------------------------------------- | ------------------------------------------------------------------------------- |
| **default**         | `bg-bg-secondary`              | `border-border-default`                                 | —                                                                               |
| **elevated**        | `bg-bg-secondary`              | `border-border-default`                                 | `hover:shadow-2xl hover:shadow-black/30`                                        |
| **interactive**     | `bg-bg-secondary`              | `border-border-default`                                 | `hover:border-border-hover hover:shadow-lg hover:-translate-y-1 cursor-pointer` |
| **glass**           | `bg-hover-bg backdrop-blur-xl` | `border-border-default`                                 | —                                                                               |
| **gradient-border** | `bg-bg-secondary`              | `bg-gradient-to-br from-accent-500/40 to-purple-600/40` | —                                                                               |

### Card Slots

- `icon`: Optional, placed top-left, `rounded-xl bg-indigo-600/10 p-3 text-indigo-400`
- `title`: `text-lg font-semibold text-white`
- `description`: `text-sm text-slate-400`
- `footer`: Optional, `mt-4 pt-4 border-t border-white/5`

---

## 8. Icon Rules (Lucide Only)

- **Source**: `lucide-react` exclusively
- **Sizing**: `w-4 h-4` (small), `w-5 h-5` (default), `w-6 h-6` (large)
- **Color**: `text-indigo-400` (accent), `text-slate-400` (muted), or current color
- **Stroke width**: Default `strokeWidth={1.5}`, use `strokeWidth={2}` for small icons
- **Aria**: Always add `aria-hidden="true"` to decorative icons
- **Container**: Wrap in `rounded-xl bg-indigo-600/10 p-3` for card icons

---

## 9. Animation Principles

### Philosophy

- Minimal, purposeful, subtle — inspired by Apple and Linear
- No floating orbs, no noise textures, no particle effects
- Animations should feel natural, not distracting

### Duration & Easing

| Purpose          | Duration          | Easing        |
| ---------------- | ----------------- | ------------- |
| Hover states     | `150ms`           | `ease-out`    |
| Entrance (fade)  | `400ms`           | `ease-out`    |
| Entrance (slide) | `500ms`           | `ease-out`    |
| Page transitions | `300ms`           | `ease-in-out` |
| Stagger delay    | `100ms` per child | —             |

### Framer Motion Presets

```tsx
// Fade in from bottom
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut" },
};

// Stagger children
const staggerContainer = {
  initial: {},
  animate: { transition: { staggerChildren: 0.1 } },
};

// Scale on hover
const hoverScale = {
  whileHover: { scale: 1.02 },
  transition: { type: "spring", stiffness: 300, damping: 20 },
};

// Fade in
const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.4 },
};
```

### What NOT to use

- ❌ Floating orbs / particles
- ❌ Noise texture overlays
- ❌ Testimonial carousels / auto-rotating
- ❌ Confetti / fireworks
- ❌ Heavy parallax
- ❌ Typing animations

---

## 10. Responsive Guidelines

### Breakpoints

| Breakpoint | Min Width | Target           |
| ---------- | --------- | ---------------- |
| `sm`       | `640px`   | Mobile landscape |
| `md`       | `768px`   | Tablet           |
| `lg`       | `1024px`  | Desktop          |
| `xl`       | `1280px`  | Large desktop    |
| `2xl`      | `1536px`  | Extra large      |

### Layout Patterns

- **Landing sections**: Full-width with `max-w-7xl mx-auto px-6 sm:px-8`
- **Grid defaults**: Single column mobile, multi-column at `md` or `lg`
- **Auth pages**: Centered single column, `max-w-md` on desktop
- **Dashboard sidebar**: Collapsible, mobile drawer overlay
- **Navbar**: Sticky, glassmorphic, mobile hamburger menu

### Typography Responsive

- `text-display` → `text-5xl` on mobile, fluid scale
- `text-hero` → `text-4xl` on mobile
- Card grids: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`

---

## 11. Glassmorphism Rules

### When to Use

- ✅ Navbar (sticky, always visible)
- ✅ CTA section (premium conversion area)
- ✅ Premium cards (max 2-3 per page)
- ❌ Regular cards
- ❌ Sidebars
- ❌ Input fields

### Glassmorphic Pattern

```css
bg-white/5 backdrop-blur-xl border border-white/10
```

### Hover Enhancement

```css
hover:bg-white/10 hover:border-white/20
```

---

## 12. Component Checklist

### Shared Props Pattern

All reusable UI components should accept:

```tsx
interface SharedProps {
  className?: string; // Allow className override
  children?: React.ReactNode; // Children where applicable
}
```

### Component List

| Component      | Status      | Variants                                                  |
| -------------- | ----------- | --------------------------------------------------------- |
| Button         | ✅ Phase 0  | primary, secondary, ghost, danger, gradient + sm/md/lg/xl |
| Card           | ✅ Phase 0  | default, elevated, interactive, glass, gradient-border    |
| Badge          | ✅ Phase 1  | default, accent, success, warning, error                  |
| Input          | ✅ Phase 0  | default, error, with-icon                                 |
| Select         | 📋 Planned  | default, error                                            |
| Modal          | 📋 Planned  | default                                                   |
| Skeleton       | 📋 Planned  | text, card, avatar                                        |
| Toast          | ✅ Existing | success, error, info, warning                             |
| LoadingSpinner | ✅ Existing | sm, md, lg                                                |
| Avatar         | 📋 Planned  | sm, md, lg, with-image, with-initials                     |

---

## 13. File Structure (Components)

```
src/components/
├── ui/                    # Reusable design system
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Badge.tsx
│   ├── Input.tsx
│   ├── Avatar.tsx
│   └── ...
├── layout/                # Landing page sections
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── Features.tsx
│   ├── HowItWorks.tsx
│   ├── Stats.tsx
│   ├── Testimonials.tsx
│   ├── CTA.tsx
│   └── Footer.tsx
├── dashboard/             # Dashboard components
│   ├── DashboardLayout.tsx
│   ├── DashboardNavbar.tsx
│   ├── DashboardSidebar.tsx
│   ├── StatCard.tsx
│   ├── QuickActionCard.tsx
│   └── RecentActivity.tsx
├── auth/                  # Auth components
│   ├── AuthLayout.tsx
│   ├── AuthCard.tsx
│   ├── AuthInput.tsx
│   ├── AuthSubmitButton.tsx
│   ├── PasswordInput.tsx
│   ├── PasswordStrengthBar.tsx
│   ├── Divider.tsx
│   └── SocialButton.tsx
├── resume/                # Resume components
│   ├── ResumeUpload.tsx
│   └── ResumeParsedData.tsx
└── common/                # Shared components
    ├── ErrorBoundary.tsx
    ├── LoadingSpinner.tsx
    └── Toast.tsx
```

---

## 14. Design Principles

1. **Clarity over complexity** — Every element should serve a purpose
2. **Consistency** — Use tokens, not hardcoded values
3. **Subtlety** — Animations and effects should enhance, not distract
4. **Accessibility** — Proper contrast, focus states, aria labels
5. **Performance** — Minimal CSS, no unnecessary JS, optimize animations
6. **Mobile-first** — All layouts start from mobile and scale up
7. **Dark by default** — The entire app is dark-themed
