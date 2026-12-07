# AGENTS.md

Project guardrails and engineering conventions for **Material 3 Expressive** (`https://material-3-expressive.micahsamter.com/`). Follow these rules on every task unless the user explicitly overrides them.

---

## 1. Task Scoping & Verification Workflow

- **Scope each pass narrowly:** Work on **one concrete feature, audit, or bug fix at a time** (for example, a responsive layout check, a single component interaction fix, an accessibility pass, or a targeted performance cleanup). Do not bundle unrelated refactors, dependency upgrades, or cosmetic rewrites into the same pass.
- **Keep diffs minimal and intentional:** Only modify files directly required by the scoped task. Preserve unrelated comments, docstrings, and untouched showcase cards.
- **Verify after every pass:**
  1. Run type-checking: `npm run lint` (`tsc --noEmit`).
  2. Run production build: `npm run build` (`vite build`) and inspect the build output for errors, warnings, or unexpected bundle bloat.
  3. Review `git status` and `git diff` to confirm every changed line belongs to the requested scope.

---

## 2. Tech Stack & Architecture

- **Framework & Language:** React `19.x`, TypeScript (`ES2022`, `react-jsx`, bundler module resolution via `tsconfig.json`).
- **Build Tooling:** Vite `8.x` (Rolldown bundler) with `@vitejs/plugin-react` and `@tailwindcss/vite`.
  - Scripts (`package.json`):
    - `npm run dev` — Vite dev server on port `3000`
    - `npm run lint` — TypeScript check (`tsc --noEmit`)
    - `npm run build` — Production build to `dist/`
    - `npm run preview` — Preview built `dist/` on port `4173`
- **Styling:** Tailwind CSS `4.x` (`@import "tailwindcss";` in `src/index.css`) with class-based dark variant (`@custom-variant dark (&:where(.dark, .dark *));`) and Material 3 CSS custom properties.
- **Animation & Icons:** `motion/react` (`motion` v12) wrapped in `<MotionConfig reducedMotion="user">` (`src/main.tsx`), and `lucide-react` icons.
- **Deployment & Hosting:** Static SPA hosted on `material-3-expressive.micahsamter.com` (`public/CNAME`, `public/_redirects` SPA fallback `/* /index.html 200`, `public/_headers` security/cache headers).
- **Important `vite.config.ts` invariants (do not remove or break):**
  - Keep `copy-unbundled-src-assets` build plugin.
  - Keep `DISABLE_HMR` handling (`hmr` and `watch`) for AI Studio compatibility.
  - Keep `allowedHosts` (`material-3-expressive.micahsamter.com`, `.micahsamter.com`) on `server` and `preview`.
  - Keep manual vendor code-splitting groups (`react-vendor`, `motion-vendor`, `icons-vendor`).
- **Showcase Architecture:**
  - `src/App.tsx` manages `themeId`, `colorMode`, and `activePage` (`1 | 2`), syncing theme tokens directly onto `document.documentElement` CSS custom properties, `.dark` class, `<meta name="theme-color">`, and `localStorage` (`m3-expressive-theme`, `m3-expressive-mode`).
  - `BentoShowcaseGrid` is memoized so theme/mode changes update purely via CSS variables without re-rendering all 30 Bento cards (Page 1: `01–15`, Page 2: `16–30`).
  - Every card wraps its content in `src/components/BentoCard.tsx`, which coordinates hover-triggered autonomous demos (`isDemoActive`) and immediately hands off control on pointer/keyboard interaction (`claimManualControl`).
  - All app roots stay wrapped in `src/components/ErrorBoundary.tsx`.

---

## 3. Typography Tokens & Rules

Fonts are loaded in `index.html` and mapped in `src/index.css`:

| Role | CSS Variable / Utility | Font Family | Weights / Axes |
| :--- | :--- | :--- | :--- |
| Display / Headings / Controls | `--font-display` / `.font-display` | `"Plus Jakarta Sans", "Roboto Flex", system-ui, sans-serif` | `500`, `600`, `700` |
| Body / UI / Kinetic Variable Type | `--font-sans` (default on `html, body`) | `"Roboto Flex", "Plus Jakarta Sans", system-ui, sans-serif` | Variable: `opsz` `8..144`, `wdth` `75..151`, `wght` `400..900` |

**Typography guardrails:**
- Do not introduce additional web font families or external font CDNs without explicit approval.
- Use `.font-display` for headings, card titles, primary interactive labels, and prominent numeric display values.
- Use `tabular-nums` for numeric indices (`01`–`30`), live readouts, timers, percentages, and slider/dial values to prevent layout jitter during animation.
- Use `whitespace-nowrap` / `truncate` with `min-w-0` on compact header strips and card headers so labels do not wrap awkwardly or cause horizontal overflow (`overflow-x: clip` is enforced on `html, body` and the root layout).
- Keep kinetic variable font animations (`font-variation-settings`) bounded within the loaded `Roboto Flex` axis ranges (`opsz: 8..144`, `wdth: 75..151`, `wght: 400..900`).

---

## 4. Color & Motion Tokens

### Dynamic Color Themes (`src/data/m3Theme.ts` & `src/index.css`)

Three dynamic themes are defined in `M3_THEMES`, each with full `light` and `dark` palettes (6 total theme/mode combinations):
- `indigo` — **Tonal Indigo** (default fallback in `src/index.css`)
- `sage` — **Botanical Sage**
- `terracotta` — **Terracotta**

Semantic CSS custom properties available everywhere:
- **Surfaces:** `--md-surface`, `--md-surface-container-lowest`, `--md-surface-container-low`, `--md-surface-container`, `--md-surface-container-high`, `--md-surface-container-highest`, and card-scoped `--bento-card-bg` (set by `BentoCard`).
- **Surface Foregrounds:** `--md-on-surface`, `--md-on-surface-variant`.
- **Accents & Containers:**
  - `--md-primary` / `--md-on-primary`
  - `--md-primary-container` / `--md-on-primary-container`
  - `--md-secondary` / `--md-on-secondary`
  - `--md-secondary-container` / `--md-on-secondary-container`
  - `--md-tertiary` / `--md-on-tertiary`
  - `--md-tertiary-container` / `--md-on-tertiary-container`
- **Outlines & Inverse:** `--md-outline`, `--md-outline-variant`, `--md-inverse-surface`, `--md-inverse-on-surface`.

**Color guardrails:**
- **No hardcoded hex colors or Tailwind palette classes** (`bg-blue-500`, `text-slate-700`, etc.) in components. Use `var(--md-*)` tokens exclusively so every component adapts seamlessly across all 6 theme/mode combinations.
- The only allowed non-token colors in components are subtle neutral alpha overlays for backdrops/state layers/rings (e.g., `bg-black/25`, `bg-white/10`, `ring-black/10 dark:ring-white/20`).
- If you add or edit a token in `M3ColorTokens` (`src/data/m3Theme.ts`), update **all 6 palettes**, `themeTokensToCssVars()`, and the `:root` fallback tokens in `src/index.css` together.
- Preserve `localStorage` error handling (`try/catch`) when reading or writing persisted theme/mode state so sandboxed or privacy-restricted contexts never crash.

### Motion Tokens (`src/data/m3Theme.ts` & `src/index.css`)

- **Motion (`motion/react`) springs (`M3_SPRINGS`):**
  - `fastSpatial` (`stiffness: 520, damping: 22, mass: 0.9`) — quick shape/press/scale responses
  - `defaultSpatial` (`stiffness: 380, damping: 20, mass: 1`) — standard spatial transitions
  - `slowSpatial` (`stiffness: 220, damping: 18, mass: 1.05`) — larger surface/container morphs
  - `fastEffects` (`stiffness: 600, damping: 38, mass: 0.8`) — critically damped color/opacity transitions (no overshoot)
  - `instant` (`duration: 0.01`) — fallback when `reducedMotion` is active
- **CSS easing utilities:** `.m3-spring` (`cubic-bezier(0.34, 1.56, 0.64, 1)`) and `.m3-standard` (`cubic-bezier(0.2, 0, 0, 1)`).
- Always clean up `setTimeout` / `setInterval` / `requestAnimationFrame` handles on unmount and when `isDemoActive` flips to `false`.

---

## 5. Contrast & Accessibility Expectations

- **WCAG 2.1 AA contrast across all 6 theme/mode palettes:**
  - Normal text: **≥ 4.5:1** contrast ratio.
  - Large text (≥ 18px bold or ≥ 24px regular), meaningful icons, borders of interactive controls, and focus indicators: **≥ 3:1** contrast ratio.
  - Always pair semantic M3 tokens with their intended counterpart (`--md-primary` + `--md-on-primary`, `--md-primary-container` + `--md-on-primary-container`, `--md-secondary-container` + `--md-on-secondary-container`, `--md-tertiary-container` + `--md-on-tertiary-container`, `--md-inverse-surface` + `--md-inverse-on-surface`, and `--md-on-surface` / `--md-on-surface-variant` on `--md-surface*`). Never place `--md-primary` text directly on `--md-primary-container` without verifying AA contrast in both light and dark modes across all three themes.
- **Touch targets & pointer ergonomics:**
  - Interactive controls must meet at least **`44px × 44px`** (`min-h-[44px] min-w-[44px]` or `min-h-[44px]` with generous horizontal padding) on touch/mobile/tablet viewports. Compact desktop heights (e.g., `lg:min-h-[34px]`–`lg:min-h-[38px]`) are only permitted at `lg:` and above.
  - Preserve `touch-action: manipulation` on interactive controls (`src/index.css`).
- **Focus visibility & keyboard operability:**
  - Never suppress `:focus-visible` outlines (`outline: 2.5px solid var(--md-primary); outline-offset: 2px;` in `src/index.css`) unless replacing them with an equally visible, ≥ 3:1 contrast focus indicator.
  - Every interactive control must be reachable and operable via keyboard (`Tab`, `Enter`/`Space`, and Arrow keys for custom sliders, tabs, radiogroups, and dials).
  - Inside `BentoCard` children, call `claimManualControl()` on `onFocus` and direct user pointer/key actions so autonomous hover demos never override keyboard or manual interaction. Isolate hover-demo state from manual state where needed.
- **Semantic HTML & ARIA:**
  - Maintain landmark structure (`<header>`, `<main>`, `<nav aria-label="...">`, `<section aria-label="...">`) and heading hierarchy (`<h1>` in header, `<h2>` in `BentoCard`).
  - Use native `<button type="button">` and form controls wherever possible; when building custom widgets (sliders, switches, tabs, radiogroups, progressbars), provide complete ARIA roles and states (`role`, `aria-label`, `aria-checked`, `aria-selected`, `aria-expanded`, `aria-current`, `aria-valuemin`/`max`/`now`).
  - Provide descriptive `aria-label` attributes on all icon-only buttons.
  - Mark decorative icons, color swatches, dot separators, backdrops, and ripple effects with `aria-hidden="true"`.
- **Reduced motion (`prefers-reduced-motion: reduce`):**
  - Use the shared singleton `useReducedMotion()` hook (`src/hooks/useReducedMotion.ts`) instead of adding per-card `window.matchMedia` listeners.
  - When `reducedMotion` is `true`, disable autonomous hover demos (already enforced by `BentoCard`), suppress ripples/continuous shimmers/overshoot springs, and fall back to `M3_SPRINGS.instant`.
  - Keep `<MotionConfig reducedMotion="user">` in `src/main.tsx` and the `@media (prefers-reduced-motion: reduce)` rule in `src/index.css`.

---

## 6. Iframe, Security Headers & External-Link Rules

- **Framing & security headers (`public/_headers`):**
  - The site serves:
    - `X-Frame-Options: SAMEORIGIN`
    - `X-Content-Type-Options: nosniff`
    - `Referrer-Policy: strict-origin-when-cross-origin`
  - **Do not weaken or remove** these headers unless explicitly instructed by the user.
  - **No third-party `<iframe>` embeds:** Keep the showcase self-contained. Do not embed external iframes (videos, widgets, docs, sandboxes) unless explicitly requested.
  - If a same-origin or explicitly approved `<iframe>` is ever introduced, it **must** include:
    - a descriptive `title` attribute (for screen readers),
    - a restrictive `sandbox` attribute granting only the minimum required capabilities (never combine `allow-scripts` and `allow-same-origin` on untrusted origins),
    - `loading="lazy"`, and
    - `referrerPolicy="strict-origin-when-cross-origin"`.
- **External links & third-party requests:**
  - Keep runtime network dependencies minimal. Currently, the only external runtime origin is Google Fonts (`https://fonts.googleapis.com` and `https://fonts.gstatic.com` in `index.html`). Do not add third-party analytics, trackers, or remote CDN scripts/images without explicit user approval.
  - Any external anchor (`<a href="https://...">`) added to the UI **must**:
    - use `https://` (never `http://` or `javascript:` URLs),
    - open safely with `target="_blank" rel="noopener noreferrer"`,
    - make external navigation clear to users (visible indicator or accessible label/hint, without relying on color alone).
  - **No client-side secrets:** Never expose `GEMINI_API_KEY` or other server secrets in client bundles, URLs, query parameters, or committed files.
