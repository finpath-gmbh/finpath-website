@AGENTS.md

# finpath.ch website: rules for Claude

This repo is the new finpath.ch, a Next.js app (App Router, TypeScript, Tailwind CSS 4)
that Coolify runs from a Docker image. The person you work with is the Fynn. He is not a
developer: explain changes in plain German or English, and always give him the preview link.

## How changes go live

- Never push to `main` directly. Work on a branch and open a pull request.
- Coolify posts a preview link on every pull request, usually within a few minutes.
  Send that link to the Fynn and wait for his approval before merging.
- CI must be green before merging. If a check fails, fix the cause. Never weaken,
  skip or delete a check to make it pass.
- Merging to `main` deploys to the staging site (before launch) or to finpath.ch (after launch).
- Keep pull requests small and focused: one topic per pull request.

## Next.js rules

- This is Next.js 16. Read the docs in `node_modules/next/dist/docs/` before using an API
  you are not sure about. Middleware is now called `proxy` (`src/proxy.ts`).
- Pages are server-rendered or prerendered. Every page must ship its real text in the HTML.
  Use client components (`"use client"`) only for interactive parts, never for whole pages.
- Never use hash routing (`#/...`) or a client-side router. Every page is a route in `src/app/`.
- Server features (route handlers, server actions, `proxy`) are allowed when a feature needs
  them, for example a contact form. Ask the CTO before adding a database, external API keys
  or new environment variables.

## Every page needs

- `export const metadata` (or `generateMetadata`) with a unique `title` and `description`
  in Swiss Standard German (write "ss", never "ß"), and `alternates: { canonical: "/<path>" }`.
- Exactly one `<h1>`.
- An entry in `src/lib/routes.ts` so it appears in the sitemap.
- Open Graph image for important pages (`opengraph-image.png` next to the page, or `openGraph.images`).
- Links to /impressum and /datenschutz in the footer.
  `npm run check` verifies most of this; CI runs the same checks.

## URLs are a contract

- `docs/url-contract.md` lists every URL the current finpath.ch has. Each one must keep
  working: either a page at the same path, or an entry in `redirects.ts` pointing to the
  closest matching new page. Never redirect everything to the home page.
- Pages marked `do-not-rewrite` keep their title, description, headings and core text.
  Change the design freely; change those words only when the Fynn asks explicitly.

## Images

- Put images in `public/images/`.
- Use `next/image` with `alt` text, `width` and `height` (or `fill` with a sized parent).

## Content

- Texts, prices, team and other content live in `src/content/` as typed TypeScript data,
  not scattered through components.
- Never invent facts, prices, percentages, customer numbers, testimonials, partner names or
  certifications. FinPath is a financial services company; wrong claims are a legal risk.
  If a figure is missing, leave a visible `TODO` in the text and tell the Fynn.

## Never

- Never put passwords, API keys, tokens or customer data in this repo. It is public.
- Never edit `src/proxy.ts`, `Dockerfile`, `.github/`, `scripts/` or `next.config.ts`
  (except the redirects list in `redirects.ts`) unless the CTO asks.
- Never add Disallow rules to robots. Previews are kept out of Google by `src/proxy.ts`.
- Never add tracking scripts, chat widgets, cookie banners or third-party embeds without
  the CTO. They affect the privacy policy.
- Never claim a form works unless it actually delivers somewhere. Say so if it does not.

## Porting the v2.2 site (`legacy/v2.2/`)

The old version is a React + Vite single-page app, kept read-only in `legacy/v2.2/` for
reference. Never edit it and never import from it; copy what you need into `src/`.
Delete the `legacy/` folder in a final pull request once the port is complete.

Port it into this repo in a single pull request, starting with the layout (header, footer) and the home page and then everything else.

- Each hash route (`#/berater`, ...) becomes a folder in `src/app/` (`src/app/berater/page.tsx`).
- `src/constants.ts` becomes typed files in `src/content/`.
- Components go to `src/components/`. Keep them server components unless they need
  state or animation; `motion` and other interactive parts go in small client components.
- Images from `src/assets/` go to `public/images/` (see Images).
- `lucide-react` and `motion` can be added with `npm install`.
- The Kunden / Berater switch must not hide content from search engines: each audience
  gets its own URL rather than toggling text on one page.
- After the new structure exists, map every path in `docs/url-contract.md` to its new page
  in `redirects.ts`.
