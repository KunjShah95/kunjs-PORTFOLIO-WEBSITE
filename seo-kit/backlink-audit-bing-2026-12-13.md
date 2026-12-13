# Bing Webmaster Tools backlink audit — 2026-12-13

Source: signed-in Bing Webmaster Tools, property https://kunjshah.in/, Backlinks
and Backlinks To Any Site (compare), read on 2026-12-13. Comparison site:
jasminshukla.com (AI automation consultant, Ahmedabad — same local queries).

## The error, in numbers

Bing's "Your site lacks inbound links from high-quality domains" (Moderate, 1 total
error) is literal: Bing currently sees **one** referring domain for this site.

### kunjshah.in — as Bing sees it

| Metric | Bing value |
|---|---|
| Total referring domains | **1** |
| Total referring pages (summary card) | 4 |
| Anchor texts | 2 |

Referring domains (Domains tab):

| Source domain | Backlink count |
|---|---|
| https://aiknow.cc | 4 |

Anchor texts (Anchor texts tab):

| Anchor text | Count |
|---|---|
| 访问 ↗ ("Visit") | 3 |
| 访问网站 ↗ ("Visit website") | 1 |

Referring pages (Pages tab, 6 rows as displayed):

| Source URL | Anchor | Target |
|---|---|---|
| https://aiknow.cc/c/directory?page=2 | 访问 ↗ | https://lattice.kunjshah.in |
| https://aiknow.cc/s/13884-lattice | 访问网站 ↗ | https://lattice.kunjshah.in |
| https://aiknow.cc/c/directory?sort=popular | 访问 ↗ | https://lattice.kunjshah.in |
| https://aiknow.cc/c/create?sort=newest | 访问 ↗ | https://walkcast.kunjshah.in |
| https://aiknow.cc/c/learn?sort=newest | 访问 ↗ | https://lattice.kunjshah.in |
| https://x.com/geekyvaishnavi/status/2111060771266576774 | kunjshah.in | https://kunjshah.in |

Notes:

- The only link to the root domain is the X post. Every aiknow.cc link points at
  a subdomain (lattice. / walkcast.), with generic Chinese "Visit" anchors from
  an AI-directory listing. There is no descriptive anchor text pointing at
  /proof-of-work or /hire-ai-agent-developer anywhere in Bing's index.
- The 17 GitHub README links published by scripts/publish-github-backlinks.ps1
  (verified 2026-12-13: dry run reports all 17 already linked) and the GitHub
  profile blog field (https://kunjshah.in) do **not** appear in Bing's
  backlink index. GitHub code search finds 25 repositories mentioning
  kunjshah.in — Bing counts none of them. More README footers will not move
  this Bing metric.

### jasminshukla.com — the comparison

Bing value: **9 referring domains, 62 links, 4 anchor texts.**

| Source domain | Links to jasminshukla.com |
|---|---|
| https://rjmetalcraft.com | 52 |
| https://rushibrassllp.com | 3 |
| https://judilinkpro.com | 1 |
| https://outreachdeskpro.com | 1 |
| https://bambak.in | 1 |
| https://aipulsen.com | 1 |
| https://strivor.uk | 1 |
| https://getfinio.co.uk | 1 |
| https://crownstone.net | 1 |

Anchor texts: www.jasminshukla.com ×48, Jasmin Shukal ×8 (typo in the
source), jasminshukla.com ×3, Visit Website ×3.

**Overlap with kunjshah.in: zero domains.** No site links to both.

### Why he has 52 links from one domain

rjmetalcraft.com is a client site he built. Its footer on every page reads
"Design and Develop by Jasmin Shukla — www.jasminshukla.com" (verified in the
page HTML, 2026-12-13). One client build = a sitewide footer link on ~52 Bing
pages. getfinio.co.uk is his own company (he is its CTO). rushibrassllp.com
(3 links) is the same client pattern. The remaining six are single-link
directories/outreach sites.

So his advantage is not higher-quality domains — most are obscure. It is
**9 distinct domains vs 1**, plus a footer-credit multiplier from client work.
That is exactly what the Bing recommendation measures.

## Context from the same account

Search Performance (2026-09-13 to 2026-12-12): **5 impressions, 0 clicks** on
Bing. The site is barely present in Bing's index yet, which is part of why the
backlink profile is this thin. New links take weeks to appear in this report;
recheck monthly, not weekly.

## What to do about it (in order)

1. **Footer credits on shipped client work.** This is the jasminshukla.com
   mechanism, and it is legitimate: where a client agrees, ship a "Built by
   Kunj Shah — kunjshah.in" footer credit on sites you build. One mid-size
   client site is worth more in Bing than all 17 GitHub READMEs combined
   (52 links / 1 domain vs 0 counted). Do not add credits to private client
   work without permission — the existing rule in offsite-backlinks.md
   (section 2) already covers owned repos only.
2. **Point directory/profile links at the root and the money pages.**
   The aiknow.cc pattern (directory listing) works — Bing found it. Repeat
   it deliberately: submit https://kunjshah.in, /proof-of-work and
   /hire-ai-agent-developer to AI/developer directories Bing indexes, with
   descriptive anchors ("Kunj Shah, AI agent developer in Ahmedabad"), not
   bare URLs or "Visit". Stop accumulating subdomain-only listings
   (lattice. / walkcast.).
3. **Earn links on domains Bing actually indexes.** From the public record,
   already-linking domains Bing has not (yet) counted: Medium (article body
   mentions the site), LinkedIn profile, Peerlist, Product Hunt (Lattice),
   Hugging Face. Add in-body links from the Medium essay to
   /proof-of-work, and keep the canonical URL identical everywhere.
4. **Use Lattice as the link magnet it already is.** 152 pages / 112 tools
   with per-tool pages is citable reference content. Tool vendor sites and
   web (non-GitHub) awesome-list/directory pages linking to a tool's Lattice
   page — with "Kunj Shah's Lattice index" style anchors — create the
   multi-domain profile Bing wants. One third-party repo
   (networkhound/dot-in, found via GitHub code search) already links to
   kunjshah.in.
5. **Execute the already-planned cross-link.** offsite-backlinks.md section 4
   (Srijan Studio reciprocal link, once the target URL is confirmed) is one
   relevant, descriptive domain — worth more than a directory.
6. **Target: 5–10 Bing-visible referring domains** with descriptive anchors
   to the root/commercial pages. That clears the spirit of the
   recommendation; chasing raw link counts from one domain (the 52-link
   footer alone) does not — Bing's card counts domains.

## What not to do

- More GitHub README footers for this metric: verified zero Bing-visible
  effect so far. Keep them for humans/LLM crawlers, not for BWT.
- Bought links, PBNs, comment spam: the recommendation exists to detect
  absence of earned signals; fake domains are the fastest way to confirm it.
- Editing the site: nothing on-site fixes this. It is purely off-site.

## Method note

Read via the signed-in BWT Backlinks UI (Backlinks For Your Site ->
Domains/Pages/Anchor texts tabs, and Backlinks To Any Site -> detailed
comparison report). The two summary counts differ slightly by tab in BWT
itself (summary card: 4 referring pages / 1 domain / 2 anchors; Pages tab:
6 rows including the X post) — both are reported above as displayed.
Screenshot of the comparison overview: backlinks-comparison-2026-12-13.png
in this folder.
