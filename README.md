# finpath-website

The new finpath.ch: Next.js 16 (App Router, TypeScript, Tailwind CSS 4), deployed by Coolify.

| Branch / event       | Deploys to                                                                |
| -------------------- | ------------------------------------------------------------------------- |
| Pull request         | `https://<pr-number>.preview.finpath.ch` (noindex), link posted on the PR |
| `main` before launch | `https://new.finpath.ch` (noindex)                                        |
| `main` after launch  | `https://finpath.ch`                                                      |

Search engines are kept out of everything except production by `src/proxy.ts`:
it sends `X-Robots-Tag: noindex` unless the server runs with `SITE_ENV=production`.

## Develop

```bash
npm ci
npm run dev        # http://localhost:3000
npm run check      # lint, typecheck, build, SEO and image checks (same as CI)
```

Node 22 (see `.nvmrc`).

## Layout

- `src/app/` pages and routes, `src/components/` UI, `src/content/` texts and data
- `src/lib/routes.ts` list of pages for the sitemap
- `redirects.ts` old finpath.ch URLs → new pages
- `docs/url-contract.md` every URL of the old site that must keep working
- `CLAUDE.md` rules for Claude

Questions about hosting, domains or settings go to the CTO.
