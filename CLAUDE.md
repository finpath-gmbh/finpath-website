# finpath.ch website: rules for Claude

This repo is the new finpath.ch. Every push to `main` deploys automatically.
Today it deploys to the staging site new.finpath.ch. After launch it deploys to finpath.ch.

## Structure

- Everything published lives in `site/`. Nothing outside it goes live.
- Every page is its own file. `/about` is `site/about.html` and
  `/services/krankenkasse` is `site/services/krankenkasse.html`.
  Never build a single-page app, a client-side router or `#/` links.
- Shared styles go in `site/assets/css/`, scripts in `site/assets/js/`,
  images in `site/assets/img/`.

## URLs are a contract

- `docs/url-contract.md` lists every URL the current finpath.ch has. Each one must
  keep working at exactly the same path, without a trailing slash.
- If a page is renamed or removed, add a 301 line to `site/_redirects` pointing to the
  closest matching page. Never redirect everything to the home page.
- Pages marked `do-not-rewrite` in the contract keep their title, meta description,
  headings and core text. Change the design freely, but change the words only when asked.
- Run `scripts/check-urls.sh` before saying the site is ready for launch.

## Every page needs

- A unique `<title>` and `<meta name="description">`, in Swiss Standard German
  (write "ss", never "ß").
- One `<h1>`. Real text in the HTML, not text added later by JavaScript or placed inside images.
- `<link rel="canonical" href="https://finpath.ch/<path>">`. It always points to the
  final domain, never to new.finpath.ch.
- Open Graph tags (og:title, og:description, og:image) for link previews.
- Alt text on every meaningful image.
- Links to /impressum and /datenschutz in the footer.
- An entry in `site/sitemap.xml` with its absolute https://finpath.ch URL.

## Never

- Never put passwords, API keys, tokens, customer data or internal figures in this repo.
- Never invent facts, prices, percentages, testimonials, client or partner names, or
  certifications. If a figure is needed and you were not given it, leave a visible
  TODO and ask.
- Never add tracking scripts, chat widgets or third-party embeds without asking first.
- Never claim a form works unless it actually sends somewhere. If it doesn't, say so.
- Never edit or delete `site/_headers`. It keeps staging out of Google, and the CTO
  removes it at launch. Never add Disallow rules to `site/robots.txt`.
- Never edit `.github/` or `scripts/` unless asked to.
- Never change DNS, Cloudflare or GitHub settings.

## How to work

- Keep commits small, and batch related changes into one push as Github as build limits.
- Work on a branch and open a pull request. The preview link appears on the PR.
  Merge when the preview looks right.
- Use conventional commit messages.
