# Growth drafts - publish nothing without per-item approval

Prepared 2026-12-13 per the kunjshah.in growth plan. Status codes:
[READY] copy done, needs your publish click. [HOLD] needs a separate yes.
Rule for every launch: end with "Built by Kunj Shah" linking to the
project page on kunjshah.in. One project launch per week, not all at once.

## 1. Unified identity copy [READY - paste into each profile]

Headline (LinkedIn, X, Instagram, Peerlist, Contra, dev.to):
AI Engineer & Agent Builder in Ahmedabad

GitHub bio (needs user scope or GitHub UI edit; blog field already set):
AI Engineer & Agent Builder in Ahmedabad | Production agents, RAG & edge vision | 164+ merged PRs | Open source contributor

Website field everywhere: https://kunjshah.in

## 2. Old portfolio redirect page [MOOT - both URLs already 404]

If the repos are ever recreated, index.html per repo:

    <!doctype html><html lang="en"><head><meta charset="utf-8">
    <title>Kunj Shah - AI Engineer & Agent Builder in Ahmedabad</title>
    <link rel="canonical" href="https://kunjshah.in/">
    <meta http-equiv="refresh" content="0; url=https://kunjshah.in/">
    <meta name="robots" content="noindex, follow"></head>
    <body><p>I moved. <a href="https://kunjshah.in/">kunjshah.in</a> is my
    current portfolio.</p></body></html>

## 3. Cross-posts and LinkedIn natives [READY - publish on your go]

Set the canonical URL to the kunjshah.in original on dev.to, Hashnode
and Medium, and link one in-body anchor to /proof-of-work.
First three essays (they already have answer boxes):

1. LangGraph vs CrewAI - /writing/langgraph-vs-crewai
2. How Much Does an AI Agent Cost in India? - /writing/how-much-does-an-ai-agent-cost-india
3. Model Routing 65% cheaper - /writing/model-routing-65-percent-cheaper

LinkedIn native template (link in first comment, not the post body):

    I benchmarked [finding in one line with the number].
    The method, the eval that can fail, and what it does not prove:
    [essay title]
    I post one build a week to 11.5K engineers here. Code on GitHub:
    github.com/KunjShah95

## 4. Six-project launch sequence [READY drafts / HOLD publishes]

Week 1 - SENTINEL-CLI (Show HN + r/commandline + Terminal Trove)
- Search target: open source terminal coding agent
- Draft Show HN title: Show HN: Sentinel - a local coding agent that shows its work (cost per turn, sandboxed tools)
- Before posting: fix the dead canonical. Either attach sentinel-cli.dev
  to the Vercel project (if you buy/own it) or change metadataBase and
  every sentinel-cli.dev URL to https://sentinel-cli.vercel.app.
- npm publish checklist [HOLD - separate yes]: confirm package name/bin
  in the SENTINEL-CLI repo, bump version, npm publish, then update the
  README + site install snippet from "git clone + npm link" to
  "npm i -g sentinel-cli". GitHub topics already added.

Week 2 - Walkcast (Product Hunt + Show HN same week, AlternativeTo)
- Search target: record website walkthrough video automatically
- Draft PH tagline: Record website walkthroughs with narration and captions - automatically
- Quick win before launch: 30-second demo recorded with Walkcast itself,
  embedded on the homepage and in the README. Topics already added.

Week 3 - Lattice (awesome-list PRs, no launch post)
- Search target: [tool name] alternatives
- Badge snippet for tool makers (paste on their README/site):

    Listed on [Lattice](https://lattice.kunjshah.in) - the stack-ordered index of AI infrastructure tools.

- Maker outreach draft [HOLD]: "Hi - your tool is listed on Lattice
  (112 AI infra tools, per-tool pages with alternatives). Listing page:
  [url]. If it is useful, a link back helps other engineers find it.
  Happy to fix any wrong details - just reply." Send only on your yes.

Week 4 - ArchMind AI (There Is An AI For That, Futurepedia, PH)
- Search target: AI architecture diagram review
- Quick win: publish one sample review report on the homepage.
  Topics already added; footer link to kunjshah.in still to add in repo.

Week 5 - EngineerOS (mcp.so, Smithery, Glama, PulseMCP)
- Search targets: system design lessons, RAG tutorial
- Draft MCP directory blurb: Learn system design by doing: sequenced
  lessons plus an MCP server that answers from the same corpus with
  citations. Topics already added; footer link still to add in repo.

Week 6 - Onramp (LinkedIn story first, then Product Hunt)
- Search target: developer onboarding tool
- Draft LinkedIn opener: "A new hire asked where the auth code lives.
  Onramp parses the whole repo, assigns the reading by role, and opens
  the PRs a senior would assign in week one."
  Link: https://kunjshah.in/projects/onramp - Topics already added.

Leave for now: Ember & Oak, TraceEdge (build-in-public only), gif,
hypit-free-cli - until the six above have had their first launch.

## 5. Awesome-list and directory PRs [READY drafts / HOLD submits]

Targets: awesome-llmops (Lattice), awesome-cli-apps (SENTINEL-CLI),
LangGraph / MCP / LLM-eval lists (EngineerOS, Lattice tool pages).
PR description template:

    Adds [name] - [one-line factual description with source link].
    Listed with alternatives at https://lattice.kunjshah.in/<tool>
    (Lattice) / case study at https://kunjshah.in/projects/<slug>.

Directories (submit on your go, one per week with launches):
AlternativeTo (Walkcast vs Loom/Scribe), Terminal Trove (SENTINEL-CLI),
mcp.so + Smithery + Glama + PulseMCP (EngineerOS MCP server),
Contra + Twine profiles for "AI agent developer Ahmedabad" with the
kunjshah.in link in the website field.

## 6. Reddit / GitHub Discussions answers [READY templates / HOLD posts]

Answer fully in-thread with the number; link the essay only when it is
the answer. Lead with original data (BenchMax: vLLM 4.1x throughput at
32 requests; routing: 65% cheaper; UPI: accuracy lies at a 0.01% base rate).

Template (LangGraph vs CrewAI threads, r/LangChain r/AI_Agents):

    Short version: CrewAI for role-play crews you describe in YAML,
    LangGraph when you need checkpoints, interrupts and a graph you
    can unit-test. I benchmarked both on the same task with an eval
    that can fail - numbers and method here if useful:
    https://kunjshah.in/writing/langgraph-vs-crewai

Template (cost threads, r/LocalLLaMA):

    Fixed-scope agent builds land in 2-4 weeks; in India that is
    typically INR 25,000+ fixed-scope or INR 1,500/hr. Full breakdown
    with retainers: https://kunjshah.in/writing/how-much-does-an-ai-agent-cost-india

## 7. Later (move 8, biggest change - plan only)

Move EngineerOS, Ember & Oak and Srijan Studio off vercel.app onto
subdomains (e.g. engineeros.kunjshah.in) or their own domains with
301 redirects from the Vercel URLs, after moves 1-4. Subdomain links
do not add referring domains, but their own launch links then count
toward kunjshah.in instead of vercel.app.
