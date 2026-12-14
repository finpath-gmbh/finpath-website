# new.finpath.ch setup runbook

Dec 14, 2026 · @Afraz

## Overview

At the end of this runbook, a push to `main` on a new GitHub repo is live on **new.finpath.ch** within a minute or two, and every pull request gets its own preview link. finpath.ch is not touched. The staging site sends a noindex header, so search engines leave it out until launch.

GitHub is the source of truth for this one repo. Forgejo pulls a copy on a schedule, for redundancy. Cloudflare's own build system watches GitHub, so there is no runner, no deploy workflow and no API token to look after.

*Diagram: A merge to main goes live on new.finpath.ch; finpath.ch is untouched (setup at a glance · GitHub is the source, Cloudflare deploys, Forgejo backs up)*

Only `main` reaches new.finpath.ch. Every other branch gets its own preview link.

**Prerequisites**

- Owner access to the company GitHub organization (installing GitHub apps needs it).
- Admin access to the Cloudflare account that holds the finpath.ch zone.
- Admin access to Forgejo.
- The CEO's GitHub username and the email address he uses for Claude.

**Names used below** (change them if you like): GitHub repo `finpath/finpath-web`, Cloudflare Pages project `finpath-web`, staging hostname `new.finpath.ch`, publish folder `site/`.

## Step 1: Create the GitHub repo and give the CEO access

The CEO gets write access to this one repo and nothing else in the organization.

1. In the GitHub organization, create a **private** repo `finpath-web`. Leave it empty: no README, license or .gitignore. You seed it in Step 2.
2. Under **Settings → Collaborators and teams**, add the CEO with the **Write** role. Write lets him and Claude push and open PRs. It does not let them change settings, secrets or integrations.
3. Check that his GitHub account has two-factor authentication. If the organization requires 2FA, GitHub enforces this for you.
4. Under **Settings → General**, turn on *Automatically delete head branches*. Merged preview branches then clean themselves up.
5. Leave **branch protection on `main` off** for now. During the staging phase, direct pushes to `main` are the point. Step 8 turns it on at launch.
6. Write down that this repo is the one exception to "Forgejo is primary", in whatever place your team records that kind of thing.

## Step 2: Seed the repo

Push one first commit from your own machine. It holds the layout and the rules Claude reads every time it works in the repo. Only `site/` is published, so notes and drafts at the top level never go live.

```text
finpath-web/
├── CLAUDE.md            rules for Claude (below)
├── README.md            two lines: what this is, who to ask
├── docs/
│   └── url-contract.md  every URL the live site has today
└── site/                the only folder Cloudflare publishes
    ├── index.html       placeholder home page
    ├── 404.html         simple not-found page
    ├── _redirects       empty for now; old URL → new URL, 301
    └── _headers         noindex for staging (Step 4); removed at launch
```

**`docs/url-contract.md`**: paste the 35 paths from the current finpath.ch sitemap: `/`, the 11 top-level pages (`/about`, `/services`, `/blog`, `/partner`, `/contact`, `/report-damage`, `/career`, `/additional-advantages`, `/app`, `/impressum`, `/more-opinions`), the 18 `/services/*` pages, and the 5 `/blog/*` posts. Add `/datenschutz` and `/services/mortgage-calculator`. Both are linked from the live site but missing from its sitemap. Mark the 10 pages with the most traffic as *do not rewrite* once you have the Search Console export.

**`CLAUDE.md`**: a starting version:

```markdown
# finpath.ch website: rules for Claude

This repo is the new finpath.ch. Pushes to `main` deploy automatically.
Today they go to the staging site new.finpath.ch; after launch they go to finpath.ch.

## Structure
- Everything published lives in `site/`. Nothing outside it goes live.
- Plain static HTML, CSS and a little vanilla JS. No frameworks, no build step,
  no npm packages, unless the CTO agrees first.
- Every page is its own file: `/about` is `site/about.html`,
  `/services/krankenkasse` is `site/services/krankenkasse.html`.
  Never build a single-page app, a client-side router or `#/` links.

## URLs are a contract
- `docs/url-contract.md` lists every URL the current site has. Each one must keep
  working at exactly the same path.
- If a page is renamed or removed, add a 301 line to `site/_redirects` pointing to
  the closest matching page. Never redirect everything to the home page.
- Pages marked "do not rewrite" keep their title, meta description, headings and
  core text. Change the design freely; change the words only when asked.

## Every page needs
- A unique `<title>` and `<meta name="description">`, in German.
- One `<h1>`. Real text in the HTML, not added later by JavaScript and not inside images.
- `<link rel="canonical" href="https://finpath.ch/<path>">`, always pointing to the
  final domain, never to new.finpath.ch.
- Open Graph tags (og:title, og:description, og:image) for link previews.
- Alt text on every image. Images compressed, ideally WebP, under 300 KB.
- Links to /impressum and /datenschutz in the footer.
- Keep `site/sitemap.xml` up to date with absolute https://finpath.ch URLs.

## Never
- Never put passwords, API keys, tokens, customer data or internal figures in this repo.
- Never invent facts, prices, percentages, testimonials, client names or certifications.
  If a figure is needed and you were not given it, leave a visible TODO and ask.
- Never add tracking scripts, chat widgets or third-party embeds without asking the CTO.
- Never claim a form works unless it sends somewhere real. Say so if it does not.
- Never edit or delete `site/_headers`. It keeps staging out of Google, and the CTO
  removes it at launch. Never add Disallow rules to robots.txt.
- Never change DNS, Cloudflare or GitHub settings. Ask the CTO.

## How to work
- Keep commits small and batch related changes into one push.
- For bigger changes, work on a branch and open a pull request; the preview link
  appears on the PR. Merge when it looks right.
```

**`site/index.html`**: a minimal placeholder page ("Neue Website in Arbeit") with a title and the canonical tag. The CEO and Claude replace it from here.

## Step 3: Create the Cloudflare Pages project, connected to GitHub

Cloudflare builds from GitHub on every push: `main` goes to production, and every other branch or PR goes to a preview URL. Choose Git integration now, because a Pages project cannot switch between Git integration and Direct Upload later.

1. In Cloudflare, go to **Workers & Pages → Create application**. If Workers is offered first, choose the **Pages** tab, then **Connect to Git**.
2. Pick **GitHub** and install the Cloudflare app on the organization. When GitHub asks which repos it may see, choose **Only select repositories → finpath-web**. Do not give it the whole organization.
3. Select `finpath-web` and set the build:
   - Project name: `finpath-web`
   - Production branch: `main`
   - Framework preset: **None**
   - Build command: leave empty
   - Build output directory: `site`
4. Save and deploy. The first build publishes the placeholder at `finpath-web.pages.dev`.
5. Under **Settings → Builds & deployments → Branch control**, check that production is `main` with automatic deployments on, and that preview deployments are set to **All non-production branches**.

What the CEO then sees: each PR gets a comment from Cloudflare with its preview link, and each branch also has a stable address, `<branch>.finpath-web.pages.dev`. Watch the build quota on your Cloudflare plan. Each push is one build, so an agent pushing many tiny commits can use it up.

## Step 4: Attach new.finpath.ch and keep it out of search

The staging site is public but sends a `noindex` header, so search engines don't list it. Anyone who has the link can open it, so don't post the link anywhere public. You remove the header yourself on launch day (Step 8).

**Custom domain**

1. In DNS for finpath.ch, check that no `new` record exists yet.
2. In the Pages project, go to **Custom domains → Set up a custom domain** and enter `new.finpath.ch`. The zone is in the same account, so Cloudflare adds the CNAME to `finpath-web.pages.dev` itself and issues the certificate, usually within minutes.

**noindex**

1. Commit `site/_headers` with this content:

```text
/*
  X-Robots-Tag: noindex
```

That one rule covers new.finpath.ch, the `pages.dev` address and every preview.

2. Do **not** add a `Disallow` to `robots.txt` as well. A crawler that is blocked from a page never sees its `noindex`, and the bare URL can still appear in search results through links.
3. Check it with `curl -sI https://new.finpath.ch | grep -i x-robots-tag`. It should print `x-robots-tag: noindex`.

The rule applies to every hostname on the project. If finpath.ch is attached while it is still in place, the live site drops out of Google, so removing it is part of the launch itself.

## Step 5: Mirror the repo into Forgejo

Forgejo **pulls** from GitHub on a timer. This is the reverse of your usual setup, and nobody ever pushes to the Forgejo copy.

1. On GitHub, create a **fine-grained personal access token**. Ideally create it on a bot or service account rather than your personal one.
   - Repository access: **Only select repositories → finpath-web**
   - Permissions: **Contents: Read-only** (Metadata read-only is added automatically)
   - Expiry: the longest your organization allows. Put a reminder in the calendar to renew it.
2. In Forgejo, go to **+ → New migration → GitHub**.
   - Clone URL: `https://github.com/finpath/finpath-web.git`
   - Access token: the token from step 1
   - Tick **This repository will be a mirror**
   - Owner: your usual organization. Name: `finpath-web`.
3. After it is created, open the repo's **Settings → Mirror settings** and set the interval to `10m`, or whatever minimum your instance allows. **Synchronize now** forces a pull at any time.
4. Do not add a push mirror from Forgejo to GitHub for this repo. Two-way mirroring causes conflicts.

If the token expires, the mirror quietly stops updating, while GitHub and the deploys keep working. Check the *last updated* time on the Forgejo repo now and then, or add it to whatever monitoring you already run.

## Step 6: Connect Claude to the repo for the CEO

The CEO works in **Claude Code in the cloud**, at [claude.ai/code](https://claude.ai/code) or in the Code tab of the Claude desktop or mobile app. Claude clones the repo into a cloud machine, makes the changes, and pushes a branch. He doesn't need a terminal or anything installed on his laptop. ([Anthropic quickstart](https://code.claude.com/docs/en/web-quickstart.md))

**You do, once:**

1. Check that his Claude plan includes cloud sessions: Pro, Max, Ultra or Team, or an Enterprise seat that includes Claude Code.
2. On a Team or Enterprise plan, a Claude organization Owner turns on the **GitHub connector** under **Organization settings → Connectors**. Without it he sees a "GitHub access is required" message instead of a sign-in button.
3. Install the **Claude GitHub App** on the GitHub organization ([install link](https://github.com/apps/claude/installations/new)). Choose **Only select repositories → finpath-web**, just as you did for Cloudflare. As organization owner, you are the one who installs or approves it.

**He does, once:**

1. Opens claude.ai/code, signs in, and clicks **Connect GitHub**, which authorizes his own GitHub account.
2. Keeps the **Default** environment. Its limited network access is enough for a static site.
3. Picks `finpath/finpath-web` in the repository selector and describes what he wants.

**How a change reaches new.finpath.ch:** Claude works on its own branch, so a session never pushes to `main` directly. When it pushes, Cloudflare builds a preview of that branch. He reviews the preview, clicks **Create PR** in the session, and then merges the PR on GitHub (or asks Claude to). The merge to `main` deploys to new.finpath.ch. Before launch, that is the whole review process.

## Step 7: Verify, then hand over

Run one full loop yourself before giving the CEO access. Each item takes a minute.

- [ ] Push a one-line change to `main` from your machine. Within a few minutes, the Pages project shows a successful production build.
- [ ] Open `https://new.finpath.ch`. The placeholder page loads over HTTPS.
- [ ] `curl -sI https://new.finpath.ch` shows `x-robots-tag: noindex`.
- [ ] Do the same check for `https://finpath-web.pages.dev`.
- [ ] Create a branch, push it, and open a PR. Cloudflare comments on the PR with a preview link, and the preview also sends `noindex`.
- [ ] Merge the PR. The change appears on new.finpath.ch.
- [ ] In Forgejo, press **Synchronize now**. The mirror shows the same latest commit as GitHub.
- [ ] Start a session at claude.ai/code with your own account, ask for a trivial change, and confirm a branch and preview appear.
- [ ] Open `https://finpath.ch`. It is still the old site, unchanged.

**Hand-over message for the CEO:** the staging link (new.finpath.ch), the link to claude.ai/code, the one-page disclaimers from earlier, and one rule: *review the preview link before you merge, and ask me before changing anything in Cloudflare or GitHub settings.*

## Step 8 (later): Launch day, switching finpath.ch over

Launch means attaching finpath.ch to the same Pages project. Nothing about the repo or the CEO's workflow changes, except that merges now go to the live site.

**The week before**

1. Export Search Console data for finpath.ch, covering pages, queries and links for the last 12–16 months.
2. Check every URL in the contract against staging:

```bash
while read -r path; do
  code=$(curl -s -o /dev/null -w '%{http_code}' "https://new.finpath.ch$path")
  echo "$code $path"
done < urls.txt | grep -v -E '^(200|301|308) '
```

No output means every old URL resolves. Anything listed needs a page or a `_redirects` line.

3. Check that canonical tags and `site/sitemap.xml` use `https://finpath.ch`, and that Impressum, Datenschutz, the cookie banner, analytics, the calculator and the damage-report flow all work. Move the privacy PDF off `cms.finpath.ch`, or keep that host running.

**Cutover**

1. Write down the current DNS records for `finpath.ch` and `www`. They are your rollback.
2. Delete `site/_headers` (or just its noindex rule) and merge to `main`. Check that `curl -sI https://new.finpath.ch` no longer shows `x-robots-tag`. Do this right before the next step, not days earlier.
3. In the Pages project, go to **Custom domains** and add `finpath.ch`, then `www.finpath.ch`. Cloudflare asks to replace the existing records; confirm.
4. Check that `curl -sI https://finpath.ch | grep -i x-robots-tag` prints nothing.
5. Add a redirect rule from `new.finpath.ch/*` to `https://finpath.ch/$1` (301), so stray staging links land on the live site.
6. In GitHub, turn on branch protection for `main`: require a pull request before merging, and block force pushes. Every change now goes through a preview.
7. Submit `https://finpath.ch/sitemap.xml` in Search Console.

**After**

Keep the old Next.js deployment running for 2–4 weeks. To roll back, put the old DNS records back. Check Search Console's page indexing and 404 reports weekly for a month. Small ranking swings are normal. A steady drop on a particular page usually means a missing redirect or changed content.

## Sources

- [Cloudflare Pages: Git integration](https://developers.cloudflare.com/pages/configuration/git-integration/): supported providers; self-hosted hosts use Direct Upload
- [Cloudflare Pages: GitHub integration](https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/): previews and checks in GitHub
- [Claude Code in the cloud: quickstart](https://code.claude.com/docs/en/web-quickstart.md): plans, GitHub connector, Claude GitHub App, branch and PR flow
- [finpath.ch sitemap](https://finpath.ch/sitemap.xml): the 35 URLs in the URL contract
