# Growth checklist - measurement setup (move 1)

Status basis: Dec 13, 2026 audit findings plus repo state on 2026-12-13.
Items marked DONE need no action. Everything else is yours to click through
in your own accounts - no credentials were used for these steps.

## 1. Bing Webmaster Tools - DONE, verify sitemap only

- Property https://kunjshah.in/ already exists and is verified
  (see seo-kit/backlink-audit-bing-2026-12-13.md).
- Remaining: Sitemaps -> submit https://kunjshah.in/sitemap.xml if not listed.
- IndexNow is already wired in code (lib/indexnow.ts, cron in vercel.json).
  After each deploy run: npm run indexnow
- BING_SITE_VERIFICATION env var is optional now that the property is
  verified; set it in Vercel only if you re-verify by meta tag.

Baseline from Bing (2026-09-13 to 2026-12-12): 5 impressions, 0 clicks;
1 referring domain (aiknow.cc), links only to subdomains plus one X post.

## 2. Google Search Console - TO DO (about 10 minutes)

1. Create a URL-prefix property: https://kunjshah.in/
2. Verify by HTML tag: Vercel project -> Settings -> Environment Variables
   -> GOOGLE_SITE_VERIFICATION = <content value from GSC>.
   The site already emits it (app/layout.tsx). Redeploy, then click Verify.
   (DNS TXT verification also works and needs no redeploy.)
3. Sitemaps -> submit sitemap.xml.
4. URL Inspection -> Request indexing for exactly these 8 URLs:
   - https://kunjshah.in/
   - https://kunjshah.in/about
   - https://kunjshah.in/proof-of-work
   - https://kunjshah.in/writing/langgraph-vs-crewai
   - https://kunjshah.in/writing/how-much-does-an-ai-agent-cost-india
   - https://kunjshah.in/writing/model-routing-65-percent-cheaper
   - https://kunjshah.in/writing/rag-implementation-best-practices
   - https://kunjshah.in/writing/how-to-vet-an-ai-agent-developer-before-hiring
5. In week 4, sort queries by impressions and improve the pages sitting
   at positions 8-20 first (title, first-paragraph answer, internal links).

## 3. Ahrefs Webmaster Tools (free) - TO DO

1. ahrefs.com/webmaster-tools -> Add site https://kunjshah.in/ -> verify
   (meta tag via a new env var? No - use the DNS or HTML-file method
   Ahrefs offers, so no code change is needed).
2. Run Site Audit once; fix any errors it reports above warnings.
3. Read Backlink Profile monthly instead of the paid plan. DR baseline
   from the free checker on 2026-12-13: 0.6 / 100.
4. Do not upgrade the Ahrefs plan for this site yet. Peers rank at
   DR 1.1-1.2 on the same topics; 5-10 real referring domains is the goal
   (see backlink-audit-bing-2026-12-13.md for the Bing-side target).

## 4. CCBot / training policy - DECIDED, coded, reversible

Owner decision (Dec 2026): allow Common Crawl.
- robots.txt now lists CCBot under allowed crawlers; AI2Bot, AI2Bot-Dolma
  and Omgilibot remain blocked.
- Content-Signal flipped to ai-train=yes in app/robots.txt/route.ts,
  app/layout.tsx, next.config.ts and vercel.json; ai.txt updated to match.
- Trade-off accepted: training corpora may learn from the site; GEO then
  depends less on live-search citation alone. Revert = one commit.

## 5. Monthly measurement (copy this table each month)

| Metric | Source | Baseline 2026-12-13 | This month |
|---|---|---|---|
| Domain Rating | Ahrefs free checker | 0.6 | |
| Referring domains | Ahrefs WT / Bing BWT | 1 (Bing-visible) | |
| Indexed pages | GSC Coverage | unknown - set after step 2 | |
| Clicks / impressions | GSC Performance | unknown (Bing: 0 / 5) | |
| LinkedIn followers | LinkedIn | ~11,500 | |
| GitHub followers | GitHub profile | 105 | |
| SENTINEL-CLI stars | GitHub repo | 9 | |

## 6. Corrections to the original plan (verified in repo/accounts)

- No branch named seo-consistency-fixes exists locally or on origin.
  The move 3/5/7 work sat uncommitted on main; it is now finished and
  committed locally (not pushed). Floors: 164+ merged PRs (74 public),
  55 resolved issues, 36 external repos, 14 shipped systems.
- Bing was already verified; the 17 GitHub README backlinks were already
  published (Bing ignores them - see the backlink audit).
- The two old github.io portfolios (kunjs-portfolio-website.io,
  kunjsportofolio.github.io) already return 404 and no such repos exist
  in either GitHub account. No redirect edit was possible or needed.
- sentinel-cli.dev does not resolve (curl 000) while the site lives at
  sentinel-cli.vercel.app, yet canonical/og/JSON-LD point at the dead
  domain. Fix options are in seo-kit/growth-drafts-2026-12-13.md.
- GitHub topics were added to SENTINEL-CLI, walkcast, lattice,
  archmind-ai, EngineerOS and onramp (verified via API, 2026-12-13).
- GitHub profile README updated and pushed: unified headline, Latest
  essays section, current PR floors. Bio update needs the user OAuth
  scope (one-click in GitHub UI; exact copy in the drafts file).
