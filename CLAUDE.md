# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Marketing site for a car-buying service (otkup vozila, "Brzi otkup automobila"). Same stack, rules and skills as the sibling projects `../PowerMax` and `../slep-sluzba`, but a separate product: do not copy their design, texts or business details unless asked. Vite + React 19 + TypeScript 6 (pinned <6.1 for typescript-eslint), Tailwind v4, shadcn/ui (`base-nova` style, Base UI primitives — use `render` prop, not `asChild`), React Router, i18next, lucide-react.

- `npm run dev` / `npm run build` / `npm run preview`
- `npm run lint` (ESLint), `npm run format` / `npm run format:check` (Prettier), `npm run typecheck`
- No test runner is configured.
- **Status:** all home page sections are built (Hero, Vehicles, Process, Benefits, About, Faq, Contact, Footer).
- **Legal page** (`/pravila-koriscenja`): terms, privacy and the photo credits the licences require. The footer must keep linking to it. Text written by Claude, the client must confirm it. If analytics or a form is added, update it.
- **Contact:** no form (user decision): enquiries come by phone, WhatsApp and Viber. The map is pinned by coordinates because searching the address shows another company.
- **Design reference:** flora.ai (layout and motion, not its assets), plus the user's recording of its older node-canvas hero. Black canvas, logo yellow as the only accent, Google Fonts only: Libre Franklin 800 italic for headings (matches the logo's lettering), Instrument Sans for body, both self-hosted through Fontsource. Dark only.
- **Hero:** a pinned line drawing scrubbed by scroll: a wrecked car (white) is winched onto our truck (yellow) and driven off, leaving "Isplata odmah". Same on phone and desktop (user wants them consistent, minimal, no photos here). Geometry and timing are pure functions in `sections/Hero/towStory.ts`, `useTowStory.ts` writes them to `[data-part]` elements without React renders. **Mobile is the primary experience.**
- **Vehicles:** on phones the cards are `position: sticky` and stack while scrolling, so no ancestor may get `overflow: hidden`. On wide screens the hovered panel widens (`flex-grow`); its text width is locked so lines never rewrap.
- Text widths are set in `em`, never `ch`: `ch` changes when the web font replaces the fallback and lines rewrap.
- **Process:** the hook beside the steps is `position: sticky` (no scroll animation). Its 25% offset in `CableTrack.tsx` must match `useReachedSteps.ts`, which lights the step numbers.
- **Faq:** the answers were written by Claude at the user's request, not by the client. The client must confirm them before launch (documents, payment, same-day claim).
- **Photos** must be real, never AI-generated. Sources and licences: `docs/foto-izvori.md`; CC BY-SA credits must be visible in the footer before launch. Blur plates and third-party phone numbers.
- Links styled as buttons use `src/components/ButtonLink.tsx`.
- **Copy source**: `docs/tekst-sa-slika.md`, transcribed from the client's mockup images. Those images are a reference for text and logo only, never for the design. FAQ answers are missing there: ask, don't invent.
- Business details: `src/config/site.ts` — placeholders until confirmed.
- Routes and section ids: `src/config/routes.ts`.
- Logo: `src/assets/brand/`, traced from a small JPEG. Replace with the original vector if the client has it.
- Serbian is the default language; a visitor's choice is saved in `localStorage` under `lang`.
- Links styled as buttons must stay plain anchors, never `<Button render={<a/>}>` — Base UI adds `role="button"` to the anchor.
- Touch targets are at least 44px.
- Motion: easing utilities `ease-out-ui`, `ease-in-out-ui`, `ease-drawer` and the one-shot `enter` utility are in `src/index.css`. Tailwind v4 `translate-*`/`scale-*` set the CSS `translate`/`scale` properties, so transition lists must name those, not `transform`. Always add a `motion-reduce:` variant.
- If you add web fonts, add metric-matched fallback `@font-face` rules per weight so the font swap doesn't shift layout.
- **Prerendering:** `npm run build` ends with `scripts/prerender.mjs`, which writes every page as ready Serbian HTML (`index.html`, `pravila-koriscenja/index.html`, `404.html`) and `main.tsx` hydrates it. The first render must therefore not depend on `window`, the date or the language; a new page must be added to `src/prerender.tsx`.
- Production hosting must serve `404.html` with status 404 for unknown paths. No SPA fallback to `index.html`. Headers (cache, CSP) are in `vercel.json`; a new outside service must be allowed in its CSP. Another host needs the same headers set up.
- `VITE_SITE_URL` (see `.env.example`) must be set for the production build, otherwise there is no canonical, og:image or sitemap. `public/og.jpg` shows the phone number and slogan: remake it when they change.
- shadcn CLI sometimes writes `import { cn } from "cn"` — always rewrite to `@/lib/utils`.
- `.claude/skills/*` are Windows junctions with absolute paths into `.agents/skills/` (not in git); recreate them if the folder is moved.

## Project rules

### Structure
```
src/
  components/ui/        # shadcn components (installed via CLI only)
  sections/<Section>/   # one folder per website part: Navbar/, Hero/, AboutUs/, Footer/ ...
  screen/               # composes all sections into the full website (e.g. MainScreen)
  hooks/<Section>/      # hooks grouped by the section that uses them, e.g. hooks/Contact/useOfferForm.ts
  i18n/
    sr/translation.json
    en/translation.json
```
Create these folders if they don't exist yet.

### Components
- Every primitive (button, label, input, card, dialog, sheet, etc.) comes from shadcn/ui — install it with the shadcn CLI and use it. Never hand-write a primitive shadcn provides.
- Code must be clean and reusable: sections compose shadcn components; shared logic goes into hooks.
- React Router (and other navigation libraries as needed) may be installed for routing/navigation.

### Text / i18n
- No hardcoded user-facing text. All strings go through i18next (`react-i18next`) with both Serbian (`sr`) and English (`en`) translations added at the same time, in `src/i18n/sr/translation.json` and `src/i18n/en/translation.json`.

### Responsiveness & performance
- Every section must be fully responsive on mobile, tablet, and desktop.
- Performance matters: use WebP (or AVIF) images with explicit width/height, lazy-load below-the-fold images and heavy sections, avoid unnecessary re-renders and large dependencies.

### Workflow per section
1. Build the section in `src/sections/<Section>/` (following the UI skill flow below).
2. Run lint and Prettier — both must pass with zero errors/warnings (install ESLint and Prettier if missing).
3. Wire the section into the main screen in `src/screen/`.
4. Test it in the browser with `example-skills:webapp-testing` at mobile and desktop widths: no console errors, no visual defects, both languages look right.
5. Run every applicable skill on the finished section and fix what it finds (the user asked for this after each section): `mobile-native`, `break-ui`, `fix-layout-shift` (throttled, cold cache), `interrupt-ui`, `animation-performance`, `find-animation-opportunities`, `emil-design-eng`, `web-design-guidelines`. Test phones in Chrome and WebKit.
6. Only then move to the next section.

## Design & UI skills — always use them

Any UI work (pages, components, styling, motion, review) must go through the installed skills below. Invoke the matching skill via the Skill tool **before** writing or reviewing code; don't rely on generic defaults. Project skills live in `.agents/skills/` (symlinked into `.claude/skills/`); `frontend-design` and `ui-ux-pro-max` are plugins.

### Standard flow for new UI
1. **`ui-ux-pro-max:ui-ux-pro-max`** — produce the design system first: style, palette, font pairing, spacing, and what to avoid for this product category. Related: `ui-ux-pro-max:design-system` (tokens), `ui-ux-pro-max:ui-styling`, `ui-ux-pro-max:brand`, `ui-ux-pro-max:banner-design`, `ui-ux-pro-max:slides`, `ui-ux-pro-max:design`.
2. **`frontend-design:frontend-design`** — commit to a distinct aesthetic direction (typography, color story, non-template layout) before building. Never ship "centered hero, three cards, footer" defaults.
3. **`shadcn`** — whenever shadcn/ui is used or a `components.json` exists: add components via the shadcn CLI, reuse existing components and import paths, theme via CSS variables. Use `migrate-radix-to-base` only when moving from Radix to Base UI.
4. **Motion (Emil Kowalski skills)** — `animate` to build any animation (easing, duration, properties); `choreograph` for multi-element/staggered motion; `gestures` for drag/swipe/sheets; `animation-performance` for jank; `interrupt-ui` for interruptibility; `apple-design` for spring/physical Apple-style UI; `emil-design-eng` for interaction polish (press/hover states, popover origin, tooltips); `mobile-native` for web apps on phones; `animate-expo` for React Native/Expo; `ask-sonner` for toasts.
5. **`example-skills:webapp-testing`** — after building or changing UI, run the app and use Playwright to screenshot it (desktop and mobile widths), click through the flows, and read browser console logs. Fix what's visibly broken before reporting done; never assume CSS looks right without looking.
6. **`web-design-guidelines`** — run before considering any UI work done: accessibility, focus states, forms, reduced motion, typography, image dimensions, dark mode, touch, locale.

### Audits and edge cases
- `find-animation-opportunities` (where motion would help), `improve-animations` (codebase motion audit/plan), `remove-animations` (when UI feels slow/over-animated).
- `fix-layout-shift` (CLS / jumping content), `break-ui` (worst-case data stress test).
- `ui-research` (study prior art before designing), `animation-vocabulary` (naming an effect), `write-swift` (Swift code).

### User-invoked only
`review-animations`, `prototype`, `pick-ui-library`, `learn-taste`, `ask-emil` have `disable-model-invocation: true` — Claude cannot call them. Suggest the user run them as slash commands (e.g. `/review-animations`, `/prototype`) when relevant.
