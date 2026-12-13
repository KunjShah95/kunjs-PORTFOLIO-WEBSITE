# Google 2026 SEO changes + backlink action pack — 2026-12-13

What Google actually changed, where kunjshah.in already stands, what was
executed on 2026-12-13, and the remaining account-side steps only the
account owner can do. Companion: `backlink-audit-bing-2026-12-13.md`
(Bing-visible profile: 1 referring domain vs jasminshukla.com's 9).

## 1. What changed at Google (official sources)

- **November 2026 core update** rolled out 10–24 Nov; the **December 2026
  core update** was pre-announced on 24 Nov and is rolling out now
  (Search Status Dashboard). Google's standing core-update guidance:
  broad systems rebalance for helpful, reliable, people-first content;
  do not make drastic "quick fix" changes during/after a rollout;
  wait a full week after completion before analysing Search Console.
- **February 2026 Discover core update** — Discover surfaces now weight
  the same quality systems; nothing Discover-specific to opt into.
- **Generative AI performance report** (Search Console) gained clicks
  and CTR (announced 1 Dec 2026). AI Overviews / AI Mode / Discover
  generative features now report impressions, clicks and CTR per page.
- **Search generative AI control** (rolled out to all properties
  31 Aug 2026): Settings > Search generative AI in Search Console.
  Default is *Include my site's links and content*. Excluding removes
  the site from AI Overviews, AI Mode and Discover generative features.
  It does not affect classic ranking or AI training (that is
  Google-Extended). See step 4.1 below.
- **Google's official AI-optimisation guidance**
  (developers.google.com/search/docs/fundamentals/ai-optimization-guide)
  restates the foundations and debunks the hacks:
  - SEO best practices remain the basis; generative features are
    grounded in the core Search index (RAG + query fan-out).
  - Eligibility = indexed + snippet-eligible + included via the
    control above. No special markup exists.
  - **llms.txt and other machine-readable files are ignored by Google
    Search** — neither help nor harm. Keep this site's for other
    engines/agents; do not invest more there for Google.
  - No "chunking", no rewriting-for-AI, no inauthentic mentions.
  - Create **non-commodity, first-hand** content; keep facts accurate
    and up to date; clear heading structure; quality images/video;
    good page experience; reduce duplicates.
  - **Scaled content abuse** is the named risk: many near-duplicate
    pages generated per query variation. One strong page per intent.
  - Local/business visibility runs through Google Business Profile.
  - Measure with the Generative AI performance report + Insights.

All of the above is "SEO is still SEO". Nothing about the December
rollout rewards new tricks; it re-weights the existing quality bar.

## 2. Where kunjshah.in already stood (verified in code, 2026-12-13)

- Indexation/crawl: Googlebot allowed in robots.txt by name; sitemap
  contains only canonical indexable URLs with honest `lastmod`
  (essays + newest-essay dates only — deploy-stamp dates were already
  removed deliberately); site: search shows pages indexed.
- Structured data: Person + Organization/ProfessionalService (geo,
  areaServed, OfferCatalog) + WebSite graph sitewide; WebPage +
  BreadcrumbList on content pages; Service + FAQPage on commercial
  and service pages; BlogPosting with real publish/update dates;
  VideoObject + video sitemap entries for project demos.
- Content depth: money pages measure 836–1,133 words with distinct
  intent each (proof-of-work, hire, two Ahmedabad-local, two service
  topics) — inside Google's anti-scaled-content guidance.
- Freshness honesty: per-page dates only where real; build stamp in
  schema `dateModified` only.
- Discovery files (llms.txt etc.) served noindex — correct, they are
  for other engines/agents, not Google.

## 3. Executed on 2026-12-13

1. **Claims accuracy sync (Google "keep accurate and up to date").**
   The site published contradictory GitHub counts: live floors said
   164 merged PRs (74 public) / 55 issues / 36 repos, while
   `public/services.md` still said 43 / 32 / 67. Ran
   `npm run sync:github` (API counts matched the floors exactly) and
   `npm run gen:services`; fixed the one test fixture that hard-coded
   a below-floor live total. Test suite: **76/76 pass** (78 with the
   in-progress tree's added tests), typecheck clean.
2. **Core Web Vitals measurement.** Added `@vercel/speed-insights`
   (`<SpeedInsights />` beside Analytics in `app/layout.tsx`) so
   real-user LCP/INP/CLS — Google's page-experience composite — is
   measurable in the Vercel dashboard instead of guessed.
3. **Lattice footer credit (live backlink, owned domain).**
   `lattice.kunjshah.in` named Kunj Shah in plain text on 152 pages
   with no link. `site.author.url` already existed
   (`https://kunjshah.in`) but the footer never used it. Patched
   `src/components/site-footer.tsx` in KunjShah95/lattice to link the
   copyright holder to the portfolio; lint clean, 1,287/1,287 tests
   and production build pass; pushed as `f02160f`. Live once Lattice
   redeploys.
4. **GitHub backlink publisher extended.** Added `agentsandbox`,
   `geomapping`, `neuron-os`, `gif`, `awesome-ai-infrastructure` to
   `scripts/publish-github-backlinks.ps1` and applied: **22/22 owned
   repos now carry the proof-of-work footer**. Also linked
   `KunjShah01/RL-A2A` under the second account (switched back to
   KunjShah95 afterwards). Honest expectation, per the Bing audit:
   Bing counted 0 of the GitHub links — these serve readers and LLM
   crawlers; they do not move the Bing domain count.

## 4. Account-side steps (owner only, ~30 minutes total)

### 4.1 Search Console — confirm generative-AI inclusion (2 min)

1. Open https://search.google.com/search-console/settings/search-gen-ai
2. Confirm the kunjshah.in property is set to **Include my site's
   links and content in Search generative AI features** (the default).
   If it inherits from a parent, set it explicitly on this property.
3. Open the **Generative AI performance report** (Search Console →
   Performance) once or twice a month: pages, queries, clicks/CTR
   from AI Overviews/AI Mode. Note which money pages earn impressions;
   feed recurring queries into essay topics (Insights report).

### 4.2 Google Business Profile — Ahmedabad local intent (10 min + verification)

Google's AI guide points local visibility at Business Profile. The
site already carries LocalBusiness-grade schema (geo, areaServed,
contactPoint); the missing piece is the profile itself.

1. Go to business.google.com → create profile: name
   "Kunj Shah | AI Engineer" (or the trading name you bill under),
   category **Software company** / **Computer consultant** (pick the
   closest live option), type: **service-area business** (no shopfront
   — do not list a home address publicly; set service area
   Ahmedabad + remote/India).
2. Website: https://kunjshah.in/ — sameAs consistency with the
   schema already on the site.
3. Complete verification (Google may require video verification for
   freelancers — budget a day for the review).
4. Add services (AI agent development, RAG development, AI automation
   consulting), hours "By appointment", and link the profile in
   `site.links` once live so schema `sameAs` can include it.

### 4.3 Directory/profile submissions — pre-filled copy

Goal from the Bing audit: 5–10 **Bing-visible** referring domains with
descriptive anchors to the root and money pages. Submit the root
domain and, where a second listing is allowed, `/proof-of-work`.
Directories gate submissions behind accounts/captchas, so these are
owner clicks with copy ready:

- **Name:** Kunj Shah — AI Engineer & Agent Builder
- **URL:** https://kunjshah.in/
- **Anchor text to request/use:** Kunj Shah, AI agent developer in Ahmedabad
- **One-liner:** AI engineer in Ahmedabad building production agents,
  RAG search and full-stack AI apps — 14 shipped systems, 164+ merged
  PRs (74 public), each with a checkable case study.
- **Categories:** AI Agents, Consulting, Freelance Software

Places, in order:
1. **aiknow.cc** — already listing the subdomains (that is your one
   Bing-visible domain today). Add/repoint a listing to the root
   domain with the anchor above.
2. **AI directories with submit pages** (find "Submit a tool" on the
   homepage; several require a free account): There's An AI For That,
   Futurepedia, Toolify, AIxploria. One root-domain listing each is
   enough; do not buy expedited-placement tiers.
3. **Profiles you already own** — set Website = https://kunjshah.in/
   everywhere it is unset (Peerlist profile, Hugging Face profile,
   Product Hunt maker profile). GitHub profile `blog` already
   verified set on 2026-12-13.
4. **Medium** — edit the body of the live essay
   (medium.com/@kkshah2005/1-year-2-internships-25-products-…)
   to link the words "proof of work" / "shipped systems" to
   https://kunjshah.in/proof-of-work in-body (not only a profile link).

### 4.4 Client-work footer credit (the competitor mechanism)

Add to every proposal/statement of work, so it is agreed before
handover rather than begged after:

> Public credit: a discreet footer line on the delivered site —
> "Built by Kunj Shah — kunjshah.in" — linking to
> https://kunjshah.in/. Removable on request for a small fee.

`getfinio.co.uk` links to jasminshukla.com this way (his own company);
`rjmetalcraft.com` gives him 52 Bing-visible links from one client
footer. One agreed client credit beats a directory submission round.

## 5. Measurement cadence (aligns with core-update guidance)

- **Weekly (2 min):** Vercel Speed Insights — LCP/INP/CLS by route;
  fix regressions on money pages first.
- **Monthly:** Bing Webmaster Tools → Backlinks referring-domain
  count (target 5–10); Search Console Generative AI report
  (impressions/clicks on /hire-ai-agent-developer,
  /ai-developer-ahmedabad, /proof-of-work); re-run
  `npm run sync:github` if floors drift.
- **After the December core update completes:** wait one full week,
  then compare week-over-week in Search Console before touching
  content. Small position moves need no action.

## 6. Deliberately not done

- No llms.txt expansion for Google (officially ignored there).
- No new programmatic/geo pages (scaled-content risk under the
  December update; current 850+ word distinct pages already cover
  the intents).
- No bought links, link exchanges, or directory spam tiers.
- No edits to the in-progress working tree beyond the targeted fixes
  above (`app/layout.tsx` Speed Insights lines, claims test fixture,
  `public/services.md` regeneration, backlink script targets).
  Heads-up found while auditing: `app/layout.tsx` now declares
  `Content-Signal: ai-train=yes` in meta while `app/robots.txt`
  still disallows training-only crawlers (CCBot etc.). Those two
  signals currently contradict each other — confirm which policy is
  intended and align them.
