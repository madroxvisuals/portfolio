# AGENTS.md

## Project Overview
- This is a Next.js based Landing Page.

## Dependencies Used
- `dotenvx`: For creating encrypted environment Files.
- `dotenvx/next-env`: Installed but not wired in (no `@next/env` override; it never took effect and was removed). Env vars are loaded by calling `config()` from `@dotenvx/dotenvx` in `src/api.service.ts`.
- `axios`: For making HTTP requests.
- `motion`: For animations and transitions.
- `resend`: 3rd party package to send emails.
- `sooner`: Package to show toast messages.
- `react-icons`: Icon sets for social/brand logos (Lucide v1 has no brand icons). The footer contact row uses the Font Awesome 6 set (`react-icons/fa6`).

rest package are all default part of a Next.js Project (next, react, react-dom, typescript, etc.)

## Versions & Upgrade Notes
- Package manager: npm (`package-lock.json`). Don't create another lockfile.
- `next` and `eslint-config-next` are pinned exactly to the same version (16.5.3); `react`/`react-dom` pinned exactly (19.3.1).
- `typescript` stays `~6.0.x`: `eslint-config-next`/`typescript-eslint` require `<6.1.0`, so TypeScript 7 is blocked.
- `eslint` stays on `^9`: `eslint-plugin-react`, `eslint-plugin-import` and `eslint-plugin-jsx-a11y` (bundled by `eslint-config-next`) don't support ESLint 10 yet.
- `@types/node` stays `^20` to match the oldest supported Node (Next 16 needs Node >= 20.9).
- `motion` is on v15: SVG values animate as inline styles, and `opacity: 0` on mount renders as 0.001.
- `next/image`: use `preload` instead of the deprecated `priority` prop.
- `new Resend()` throws at module load without `RESEND_API_KEY`, so `next build` fails if `.env` is missing.

## Folder Structure
```
src/
├── app/
│   ├── _sections
│   │    ├── About
│   │    │   ├── _components
│   │    │   │   └── SectionIntro.tsx
│   │    │   └── About.tsx
│   │    │
│   │    ├── BrandSnapshots
│   │    │   ├── _components
│   │    │   │   ├── DesktopNodeLabel.tsx
│   │    │   │   ├── DesktopNodeMaker.tsx
│   │    │   │   └── MobileNode.tsx
│   │    │   └── BrandSnapshots.tsx
│   │    │
│   │    ├── FeaturedProjects
│   │    │   ├── _components
│   │    │   │   ├── GalleryHeader.tsx
│   │    │   │   └── ProjectCard.tsx
│   │    │   └── FeaturedProjects.tsx
│   │    │
│   │    ├── FloatingActions
│   │    │   ├── _components
│   │    │   │   ├── OfferCard.tsx
│   │    │   │   ├── OffersButton.tsx
│   │    │   │   ├── OffersCover.tsx
│   │    │   │   ├── OffersDialog.tsx
│   │    │   │   ├── OffersTabs.tsx
│   │    │   │   └── SantaHat.tsx
│   │    │   └── FloatingActions.tsx
│   │    │
│   │    ├── Footer
│   │    │   ├── _components
│   │    │   │   ├── Field.tsx
│   │    │   │   ├── Magnetic.tsx
│   │    │   │   └── SocialRow.tsx
│   │    │   └── Footer.tsx
│   │    │
│   │    ├── Testimonials
│   │    │   ├── _components
│   │    │   │   └── Stars.tsx
│   │    │   └── Testimonials.tsx
│   │    │
│   │    ├── Header.tsx
│   │    ├── Hero.tsx
│   │    ├── HowWeWork.tsx
│   │    ├── Marquee.tsx
│   │    ├── Services.tsx
│   │    └── WhyChooseUs.tsx
│   │    
│   ├── api
│   │    └── contact
│   │        └── route.ts
│   │
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── robots.ts
│   └── sitemap.ts
│
├── constants/
│   ├── about.constants.ts
│   ├── app.constants.ts
│   ├── brandSnapshots.constants.ts
│   ├── footer.constants.ts
│   ├── howWeWork.constants.ts
│   ├── offers.constants.ts
│   ├── services.constants.ts
│   ├── site.constants.ts
│   ├── testimonials.constants.ts
│   └── whyChooseUs.constants.ts
│
├── types/
│   ├── app.types.ts
│   ├── featuredProjects.types.ts
│   ├── offers.types.ts
│   └── testimonials.types.ts
│
├── api.service.ts
└── utils.ts

.env
.env.keys
.gitignore
AGENTS.md
```

## Project Structure Rules
- If any component has many children components, then create a folder named `_components` inside that component's folder and place all the child components inside it.
- The props for a component are always kept within the same component.tsx file.
- If there are too many constants for a component/page, we create a separate *.constants.ts file.
- If there are too many types for a component/page, we create a separate *.types.ts file.

## Offers Dialog
- Packages, prices and dates live in `src/constants/offers.constants.ts`. The dates are display text only: nothing hides the offers when the campaign ends.
- It opens by itself 2 seconds after every page load (`OFFERS_AUTO_OPEN_DELAY_MS`, effect in `FloatingActions.tsx`).
- Every opening starts from the cover (`public/offer_cover.png`); its Continue button leads to the tabs. The cover is laid over the hidden tabs, so both always have the same size. The image is imported in `app.constants.ts` (not a path string), so replacing the file is never hidden by the image cache. It is always shown whole. On laptops the button is placed in the image's empty bottom-left space (`.offers-continue` in `globals.css`), so check that when the image changes.
- "Claim this offer" fills in the subject and message of the footer's contact form, found by the ids in `CONTACT_FORM_FIELDS`.

## SEO
- Site name, production URL, title and description live in `SITE` (`src/constants/site.constants.ts`). Change `SITE.url` there when the domain changes; the canonical link, `robots.ts`, `sitemap.ts` and the JSON-LD all use it.
- `SITE.url` must be `madrox-visuals.vercel.app` (or a custom domain), not `portfolio-madrox-visuals.vercel.app`: Vercel serves that one with `x-robots-tag: noindex`.
- The WebSite + Organization JSON-LD is in `src/app/page.tsx`. Only describe what is visible on the page, and don't add review markup for our own testimonials.
- Add a `sitemap.ts` entry for every new page.

## Import Statements Rules
- Type definitions are always imported with `type` keyword after the import, so during build those modules are not used in js.
- Import statements are ordered in order of the lengths of each statement.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
