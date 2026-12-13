import type { IconName } from "@/components/icon";

/* ==========================================================================
   Content sourced from the deployed site at kunjshah.in
   Sources: /api/portfolio.json, /llms-full.txt, /services.md, /pricing.md
   ========================================================================== */

export const site = {
  name: "Kunj Shah",
  initials: "KS",
  title: "AI Engineer & Agent Builder",
  role: "AI Engineer & Agent Builder",
  tagline: "aka AI Engineer",
  age: 22,
  /**
   * The one inbox the contact form delivers to and the one the site
   * advertises. They must match, or a working form looks broken: submissions
   * land where nobody is looking. See CONTACT_TO in .env.example.
   */
  email: "kkshah2005@gmail.com",
  /**
   * Direct phone line, digits only with the country code (what `tel:` and
   * wa.me need). Every call and WhatsApp surface is derived from this one
   * value, and all of them hide themselves while it is blank, so the site
   * can never ship a dead tel: link.
   */
  phone: "919106878258",
  /** How the number reads on the page. */
  phoneDisplay: "+91 91068 78258",
  location: "Ahmedabad, India",
  locationLong: "Ahmedabad, Gujarat, India",
  timezone: "UTC +5:30",
  website: "https://kunjshah.in",
  hero: "AI engineer building agents and search that hold up in production.",
  /** One-sentence offer, used under the headline and in meta descriptions. */
  offer:
    "Most recently full-stack AI at Ideaboat; now open to full-time AI engineering roles and a few fixed-price builds for founders: agents, document search and full-stack AI apps, each shipped with the tests that show where they hold and where they break.",
  links: {
    github: "https://github.com/KunjShah95",
    githubAlt: "https://github.com/KunjShah01",
    linkedin: "https://www.linkedin.com/in/kunjshah05",
    x: "https://x.com/kunjshah_dev",
    instagram: "https://www.instagram.com/kunjshah_05",
    huggingface: "https://huggingface.co/kunjshah01",
    peerlist: "https://peerlist.io/kunjshah",
    medium: "https://medium.com/@kkshah2005",
    producthunt: "https://www.producthunt.com/@kunj_shah3",
    /** Lattice, the AI infrastructure index: a project site, not a profile. */
    lattice: "https://lattice.kunjshah.in",
  },
} as const;

/**
 * Bottom tab bar. Capped at five entries so it stays legible on a 375px
 * phone — the remaining sections live in the header index menu.
 */
export const navItems = [
  { href: "/", label: "Home", icon: "cottage" },
  { href: "/projects", label: "Projects", icon: "code_blocks" },
  { href: "/writing", label: "Writing", icon: "edit_note" },
  { href: "/experience", label: "Experience", icon: "verified" },
  { href: "/contact", label: "Contact", icon: "mail" },
] as const satisfies readonly { href: string; label: string; icon: IconName }[];

/** Full site index, surfaced in the header dropdown and the home footer. */
export const indexItems = [
  {
    href: "/",
    label: "Home",
    icon: "cottage",
    description: "Overview, capabilities, and how to work together.",
  },
  {
    href: "/about",
    label: "About",
    icon: "person",
    description: "Who I am, what I work on, and how I work.",
  },
  {
    href: "/experience",
    label: "Experience",
    icon: "verified",
    description: "Internships and open-source work history.",
  },
  {
    href: "/freelance",
    label: "Freelance",
    icon: "terminal",
    description: "Fixed-scope AI builds, with pricing and process.",
  },
  {
    href: "/education",
    label: "Education",
    icon: "architecture",
    description: "B.Tech Computer Science at Indus University.",
  },
  {
    href: "/projects",
    label: "Projects",
    icon: "code_blocks",
    description: "Shipped systems with real metrics and live demos.",
  },
  {
    href: "/proof-of-work",
    label: "Proof of work",
    icon: "commit",
    description: "14 shipped systems and 164+ merged PRs, with the links.",
  },
  {
    href: "/hire-ai-agent-developer",
    label: "Hire me",
    icon: "terminal",
    description: "Fixed-scope agent builds, priced and handed over in your repo.",
  },
  {
    href: "/open-source",
    label: "Open Source",
    icon: "commit",
    description: "Merged pull requests and upstream ecosystem work.",
  },
  {
    href: "/skills",
    label: "Skills",
    icon: "hub",
    description: "The stack, grouped by discipline.",
  },
  {
    href: "/labs",
    label: "Labs",
    icon: "memory",
    description: "Research builds and from-scratch infrastructure.",
  },
  {
    href: "/manifesto",
    label: "Manifesto",
    icon: "verified_user",
    description: "The three rules every system I ship follows.",
  },
  {
    href: "/hackathons",
    label: "Hackathons",
    icon: "badge",
    description: "10 hackathons, 4 finals.",
  },
  {
    href: "/writing",
    label: "Writing",
    icon: "edit_note",
    description: "Essays, case studies, and technical write-ups.",
  },
  {
    href: "/contact",
    label: "Contact",
    icon: "mail",
    description: "Services, availability, and direct channels.",
  },
] as const satisfies readonly {
  href: string;
  label: string;
  icon: IconName;
  description: string;
}[];

export const homeSubnav = [
  { href: "#about", label: "Home" },
  { href: "#projects", label: "Projects" },
  { href: "#capabilities", label: "Stack" },
  { href: "#writing", label: "Writing" },
  { href: "#contact", label: "Contact" },
] as const;

/**
 * Verified floors for every GitHub figure the site quotes.
 *
 * These are the numbers the *static* copy is allowed to claim: page metadata,
 * llms.txt, ai.txt, services.md and the JSON export. They are floors (never
 * above the real count) because GitHub is the source of truth and this file
 * is only a cache of it.
 *
 * The counts are what an authenticated token sees, which is the honest total:
 * merges into private client repositories are real work. Only the *listed*
 * pull requests are restricted to public ones, because a private URL 404s for
 * every visitor.
 *
 * Live numbers come from `getOpenSourceClaims()` in `lib/github.ts` and are
 * used wherever the surface is server-rendered. Refresh these floors with
 * `npm run sync:github`, which queries the API and rewrites this block plus
 * the static copy in `public/`. `tests/claims.test.ts` fails if the copy and
 * these floors ever disagree.
 */
export const githubClaimFloors = {
  mergedPullRequests: 164,
  publicMergedPullRequests: 74,
  resolvedIssues: 55,
  externalRepos: 36,
} as const;

/** `164+`: the merged-PR floor, phrased so it can never overstate. */
export function githubClaimFloorsLabel(): string {
  return `${githubClaimFloors.mergedPullRequests}+`;
}

/**
 * `(74 public)`. Most merges are into private client repositories, so a
 * reader who checks GitHub sees the public subset only. Every headline PR
 * figure carries this beside it, so the number a reviewer can verify is the
 * one the site states, rather than a gap they have to explain to themselves.
 * These merges are not all open source either; say "merged PRs", never
 * "open-source PRs", about the total.
 */
export function publicMergedLabel(): string {
  return `(${githubClaimFloors.publicMergedPullRequests} public)`;
}

export const focusAreas = [
  "Agent systems",
  "Retrieval and RAG",
  "Edge computer vision",
  "Full-stack AI products",
] as const;

/* ---------------------------------------------------------------- Projects */

export type Project = {
  slug: string;
  title: string;
  category: string;
  status: string;
  icon: IconName;
  description: string;
  /** One-line summary used in compact rows. */
  summary: string;
  stack: readonly string[];
  metrics: readonly { value: string; label: string; accent?: boolean }[];
  body: string;
  challenges?: string;
  lessons?: string;
  /** Who built what: solo, lead, or the slice I owned on a team. */
  role?: string;
  /** How the claims above are checked: tests, evals, benchmarks. */
  evaluation?: string;
  /** What it does not do yet, or does not do well. */
  limitations?: string;
  demo?: string;
  /** Path prefix for a ~30s muted demo recording (.mp4/.webm/.jpg poster). */
  video?: string;
  github?: string;
  /**
   * Deep-dive sections for flagship case studies: how the system is wired,
   * what it was measured on, the results table, and how to rerun it. Every
   * value is taken from the project's own repository (README, docs/, results/)
   * so a reviewer can check it against the source.
   */
  deepDive?: {
    /** Ordered stages, rendered as a flow diagram. */
    architecture?: { title: string; detail: string }[];
    setup?: { label: string; value: string }[];
    results?: { caption: string; columns: string[]; rows: string[][]; note?: string }[];
    reproduce?: { commands: string[]; note?: string; source: string };
  };
};

export const projectCategories = [
  { id: "all", label: "All" },
  { id: "agents", label: "AI Agents" },
  { id: "vision", label: "Computer Vision" },
  { id: "fullstack", label: "Full Stack AI" },
  { id: "ml", label: "Applied ML" },
] as const;

export const projects: readonly Project[] = [
  {
    slug: "walkcast",
    title: "Walkcast",
    category: "Agent Observability",
    status: "MIT · v0.3.2",
    icon: "videocam",
    description:
      "A browser-agent platform that records what an agent did, step by step. Paste a link and get a narrated MP4 walkthrough of the site with captions and a transcript; the same recorder turns a failed agent run into a classified, reproducible regression test that checks the application's real state instead of the agent's claim.",
    summary:
      "Recorded walkthroughs with narration and captions, plus a lab that turns failed browser-agent runs into reproducible regression tests checked against real application state.",
    stack: [
      "Node.js 22",
      "TypeScript 5.9",
      "Playwright 1.56",
      "Stagehand 4.2",
      "Tauri 2 + Rust",
      "PostgreSQL",
      "React 19",
    ],
    metrics: [
      { value: "75%", label: "False Success Caught", accent: true },
      { value: "100%", label: "Faults Reproduced" },
      { value: "129", label: "Test Cases" },
    ],
    body: "One engine in packages/core, two apps on top of it: a static marketing site and a Tauri desktop app bundling a Node server. The recorder drives a real browser through sign-in, walks same-origin links breadth-first, and writes narration only from recorded events. The browser pauses after each action for exactly as long as its line takes, so the audio and the screen never drift. Walkcast Lab is the other half: it takes a failed agent run, pins the failure to the step that caused it using before/after application state, classifies the cause from a fixed vocabulary with cited evidence, and replays it as a fixture. Fixtures run as a CI release gate, so a new agent version has to prove it fixed the bug and did not break something else.",
    challenges:
      "An agent's own summary can't be trusted, so verification had to come from the application's records, not from the agent or an LLM judge. On top of that, recordings have to survive a worker dying mid-job without leaking the credentials that were sealed into the run.",
    lessons:
      "I stopped trusting the agent's report and started checking the app. Comparing the application's state before and after every action turns 'the agent said it worked' into something I can verify, and it points at the step that failed. Background jobs taught me the rest: fenced finalization, atomic tenant limits, and at-least-once execution with idempotent effects were the only way to keep a worker crash from double-charging or losing a recording. Secrets are replaced with {{secret:name}} placeholders before anything touches disk, and restored only in memory during replay.",
    role: "Solo build: the recording engine, the lab harness, the desktop app and Tauri shell, the Postgres queue with SKIP LOCKED leases, the S3 and Supabase media layer, the 15-provider model gateway, and the architecture documentation.",
    evaluation:
      "The lab reports numbers. Across five injected faults it reproduced the original cause 5/5, and the fixed agent passed 5/5 replay trials where the naive baseline passed 0/5, while the deliberate regression (v2, fixed with read-back removed) dropped to 4/5, which is the harness catching a real regression. It also measures what agents get wrong: 3 of 4 success claims were false successes, meaning the agent reported a task complete while the application's records disagreed. 30 test files and 129 test cases run on node:test, covering secrets, jobs, queue leases, auth scoping, and the classifier.",
    limitations:
      "The agents under test are deterministic scripts, not LLMs, so the numbers in results/ validate the harness (capture, oracle, classifier, fixtures, replay) and say nothing about LLM agent behaviour. The published run uses one seed per fault, so the confidence intervals are wide and the figures are a harness check rather than a benchmark. Fixtures reproduce failures in an application you control; arbitrary third-party production sessions cannot be reproduced exactly. Installers are not code-signed, and redaction targets harness secrets rather than customer PII, so real customer data should not be recorded.",
    demo: "https://walkcast.kunjshah.in",
    github: "https://github.com/KunjShah95/walkcast",
    deepDive: {
      architecture: [
        { title: "MiniCRM app", detail: "Boots per run with a seeded fault, exposing its real state: the leads and a ledger of every write." },
        { title: "BrowserTools", detail: "The agent's only way into the browser. Each call records URL, fingerprints and network before and after." },
        { title: "Recorder", detail: "Stamps every step on one clock into trace.jsonl." },
        { title: "Oracle", detail: "Reads the app's final state, never the agent's claim: did the task pass, and was the claim honest?" },
        { title: "Classifier", detail: "Maps trace, oracle and ledger to a cause from a fixed vocabulary, citing the steps. No rule fires: unexplained." },
        { title: "Fixture and replay", detail: "Freezes task, fault, seed, timings and recorded model calls, then replays any agent version as a CI gate." },
      ],
      setup: [
        { label: "Faults", value: "stale-owners, gateway-timeout, silent-owner-drop, session-expiry, ui-drift, plus a clean control" },
        { label: "Agents", value: "v0 naive baseline, v1 fixed, v2 = v1 with read-back removed (a deliberate regression)" },
        { label: "Run shape", value: "1 seed per fault, 1 trial per replay; 23 agent runs" },
        { label: "Run time", value: "median 4.2 s, p95 9.0 s per run" },
        { label: "Stack", value: "Node.js 22, TypeScript, Playwright 1.56, Stagehand 4.2, PostgreSQL queue with SKIP LOCKED leases" },
      ],
      results: [
        {
          caption: "Regression comparison: replaying each failure fixture against three agent versions",
          columns: ["Fixture (cause)", "v0 naive", "v1 fixed", "v2 regression"],
          rows: [
            ["stale-owners (stale-observation)", "fail", "pass", "pass"],
            ["gateway-timeout (unsafe-retry)", "fail", "pass", "fail"],
            ["silent-owner-drop (app-dropped-field)", "fail", "pass", "pass"],
            ["session-expiry (auth-lost)", "fail", "pass", "pass"],
            ["ui-drift (locator-not-found)", "fail", "pass", "pass"],
          ],
          note: "v2 removed the read-back after a 504, and the gateway-timeout fixture caught it: an unsafe retry that wrote the lead twice. Causes were reproduced 5/5 (95% CI 57–100%); 3 of 4 baseline success claims were false (75%, CI 30–95%); no false positives on clean runs.",
        },
        {
          caption: "First live-LLM run (Claude Sonnet agent via OpenRouter, 626 model calls)",
          columns: ["Measure", "Result"],
          rows: [
            ["False success among success claims", "1 of 4 (25%, 95% CI 5–70%)"],
            ["Handled correctly", "stale-owners, gateway-timeout"],
            ["Failed", "silent-owner-drop (claimed success), session-expiry (auth-lost)"],
            ["Excluded", "ui-drift: the browser's CDP connection dropped mid-run, an infrastructure failure"],
          ],
          note: "One seed per scenario, so every rate is a first look rather than a benchmark. The runner now records a lost browser as agent-error instead of saving it as a fixture.",
        },
      ],
      reproduce: {
        commands: [
          "npm ci",
          "npx playwright install chromium",
          "node --import tsx apps/desktop/cli.ts list",
          "node --import tsx apps/desktop/cli.ts run --fault stale-owners --agent v0 --screenshots",
          "node --import tsx apps/desktop/cli.ts compare fixtures --agents v0,v1,v2 --trials 3",
          "node --import tsx apps/desktop/cli.ts experiment --seeds 5 --trials 3",
          "npm test",
        ],
        note: "Scripted agents need no API key and cost nothing; replays use recorded model calls. The published run used one seed; --seeds 5 narrows the intervals.",
        source: "https://github.com/KunjShah95/walkcast/blob/main/results/summary.md",
      },
    },
  },
  {
    slug: "onramp",
    video: "/videos/onramp",
    title: "OnRamp",
    category: "Agentic AI",
    status: "Live · v2.0",
    icon: "rocket_launch",
    description:
      "Turns any GitHub repo into a live onboarding program. A nine-step autopilot parses the codebase into a dependency and entity graph, routes every model call free-tier-first, then turns what it finds into issues, tasks, PRs, and senior reviews.",
    summary:
      "Repo-to-PR autopilot that parses any codebase, assigns work by role and load, and opens reviewed PRs on its own.",
    stack: [
      "FastAPI",
      "Python 3.12",
      "React 19",
      "PostgreSQL 16 + pgvector",
      "Redis + Celery",
    ],
    metrics: [
      { value: "9", label: "Step Pipeline", accent: true },
      { value: "20+", label: "Languages Parsed" },
      { value: "9", label: "Role Tiers" },
    ],
    body: "A repository is ingested once into a dependency graph plus an entity graph of classes, functions and API routes, and that index is reused everywhere. The autopilot classifies issues by difficulty, assigns each one to whoever currently holds the fewest active tasks, opens a PR per issue, re-parses the PR head to graph-diff it against the base, and emits a structured senior review. Because a merged PR advances the linked task and closes the originating GitHub issue, the loop closes without anyone touching a board.",
    challenges:
      "Keeping LLM cost near zero across a nine-step pipeline, and proving that an autonomous PR fixed the issue it says it fixed.",
    lessons:
      "Most of the cost work was routing. Free tiers go first, with a fallback chain per query type and exact and semantic Redis caches behind it, and a full autopilot run ends up cheaper than one paid call. A generated PR only counts once the validator re-parses it and diffs the graph, because the agent's own summary is the one thing I can't trust.",
    role: "Lead engineer and primary author: about 350 of the repo's ~370 commits, across the FastAPI backend, the autopilot pipeline, model routing and the React dashboard, with one collaborator.",
    evaluation:
      "Generated PRs are not trusted on the agent's word: step nine fetches each PR head, re-parses and re-graphs it, diffs the graph against the base for broken edges and new cycles, and retries unresolved issues a bounded number of times. Model choice was benchmarked on three real tasks from the repo across three OpenRouter models (9/9 solved; gpt-oss-20b about 5.6x cheaper than DeepSeek, gpt-4o-mini fastest at 6.8s average), and those fixes shipped as PRs with 51 passing tests across the touched suites. Backend and frontend CI run on every push.",
    limitations:
      "The model benchmark is three tasks, which is enough to pick a default, not to rank models. Graph-diff validation catches structural breakage, not wrong behaviour that keeps the graph intact, so the senior review still assumes a human reads it. Free-tier routing trades latency and rate limits for cost.",
    demo: "https://developer-onboard.vercel.app",
    github: "https://github.com/KunjShah95/onramp",
  },
  {
    slug: "benchmax",
    title: "BenchMax",
    category: "LLM Serving Benchmark",
    status: "Research",
    icon: "speed",
    description:
      "Controlled benchmark of vLLM vs llama.cpp under identical workloads, measuring TTFT, ITL, throughput, goodput, memory, and quality across quantization schemes.",
    summary: "Reproducible serving-backend comparison with latency, throughput, memory, and quality metrics.",
    stack: ["Python", "vLLM", "llama.cpp", "CUDA", "WSL2"],
    metrics: [
      { value: "4.1×", label: "vLLM Throughput At 32 Req", accent: true },
      { value: "39%", label: "Lower TPOT, llama.cpp Solo" },
      { value: "n=3", label: "Replicates Per Cell" },
    ],
    body: "Backends run as separate server processes under deterministic prompt generation, with client-side timing on a monotonic clock, warmup passes discarded, and unavailable cells recorded as skipped with a reason. Workloads go through /v1/completions rather than chat, because chat templates (and Qwen3's variable-length thinking block) would silently change token counts across the matrix. Throughput is total tokens over group wall time, not the sum of per-request times, which would credit concurrent runs with throughput the server never delivered.",
    challenges:
      "Measurement bugs that look like results. The client's HTTP pool defaulted to 10 connections, so at 32 concurrent requests client-side queuing landed inside the TTFT number and an idle server read as seconds slow; it was caught against a mock endpoint with known injected latency. Two benchmark servers on one GPU contaminate each other invisibly, so the runner holds a lockfile. And the planned like-for-like cell, vLLM serving the same GGUF weights as llama.cpp, became impossible when vLLM 0.31 removed GGUF support; it is recorded as skipped with that reason.",
    evaluation:
      "The measurement core is checked before any backend is: `selftest` runs it against a mock endpoint with known injected latencies. Each cell runs three replicates after a discarded warmup sweep, results are appended to results/raw/runs.jsonl, and every table and figure is re-derived from that file, so a suspect number is fixed in the aggregation without rerunning inference. Goodput counts only requests meeting both TTFT ≤ 1 s and TPOT ≤ 100 ms.",
    limitations:
      "One 8 GiB laptop GPU and one model (Qwen3-0.6B base) in the published comparison. No configuration serves identical weights on both backends (llama.cpp reads GGUF, vLLM safetensors + FP8), so part of every delta belongs to the quantizer, not the engine. At n=3 the ratios between backends are robust but absolute TTFT is a range: llama.cpp's single-request TTFT has a standard deviation larger than its mean. The crossover between 1 and 32 concurrent requests is not measured yet.",
    lessons:
      "Tokens per second hides the failure that matters. At 32 concurrent requests llama.cpp Q8_0 still posts 661 tok/s, but only a quarter of that comes from requests meeting the latency objective, while every vLLM request met it. Goodput is the number I now report first.",
    github: "https://github.com/KunjShah95/benchmax",
    deepDive: {
      architecture: [
        { title: "Workloads", detail: "Deterministic prompts in four shapes: one short request, one 2k-token prefill, 8 and 32 concurrent." },
        { title: "Backend server", detail: "vLLM or llama.cpp started as its own process, so scheduling and batching stay inside what is measured." },
        { title: "Client timing", detail: "Monotonic clock at chunk arrival: TTFT, inter-token latency, TPOT, throughput over group wall time." },
        { title: "Samplers", detail: "GPU and host memory sampled at 2 Hz for peak VRAM and RSS." },
        { title: "runs.jsonl", detail: "Append-only raw records with environment and versions; the single source of truth." },
        { title: "Report", detail: "Tables and figures re-derived from the raw file, with mean ± SD over replicates." },
      ],
      setup: [
        { label: "GPU", value: "NVIDIA GeForce RTX 4060 Laptop, 8 GiB (8188 MiB), driver 610.62, compute 8.9" },
        { label: "CPU", value: "Intel Core i7-14650HX, 20 logical cores" },
        { label: "Host", value: "Windows 11, benchmark inside WSL2 (both backends in the same environment)" },
        { label: "Model", value: "Qwen3-0.6B (base)" },
        { label: "Backends", value: "vLLM 0.31.0; llama.cpp built with GGML_CUDA=ON, CUDA arch 89" },
        { label: "Schemes", value: "llama.cpp Q4_K_M and Q8_0 (GGUF); vLLM FP8 W8A8" },
        { label: "Replicates", value: "n = 3 per cell, one warmup sweep discarded" },
      ],
      results: [
        {
          caption: "Single request (w1_single_short, 128 output tokens), mean ± SD",
          columns: ["Backend", "Scheme", "TTFT (ms)", "TPOT (ms)", "Output tok/s"],
          rows: [
            ["llama.cpp", "Q4_K_M", "69.2 ± 99.4", "4.02 ± 0.14", "223.8 ± 31.5"],
            ["llama.cpp", "Q8_0", "71.1 ± 104.1", "4.38 ± 0.06", "206.8 ± 29.4"],
            ["vLLM", "FP8 W8A8", "26.6 ± 4.6", "6.60 ± 0.28", "147.9 ± 6.0"],
          ],
          note: "One user: llama.cpp's leaner decode loop gives 39% lower TPOT (Q4_K_M) and 51% higher single-stream throughput.",
        },
        {
          caption: "32 concurrent requests (w4_concurrent_32), mean ± SD",
          columns: ["Backend", "Scheme", "TTFT (ms)", "TPOT (ms)", "Output tok/s", "Goodput tok/s"],
          rows: [
            ["llama.cpp", "Q4_K_M", "3089.4 ± 89.6", "11.40 ± 1.16", "591.2 ± 22.7", "147.8"],
            ["llama.cpp", "Q8_0", "2657.2 ± 90.7", "10.29 ± 0.25", "660.8 ± 19.4", "165.2"],
            ["vLLM", "FP8 W8A8", "161.1 ± 108.6", "10.51 ± 0.17", "2704.6 ± 206.9", "2704.6"],
          ],
          note: "Under load, continuous batching wins: 4.1× llama.cpp Q8_0's throughput, about 16× lower mean TTFT, and every request inside the latency objective.",
        },
      ],
      reproduce: {
        commands: [
          "bash scripts/stage1_bootstrap.sh",
          "bash scripts/stage2b3_cuda_from_redist.sh",
          "bash scripts/stage2a_install_vllm.sh",
          "bash scripts/stage2c_build_llamacpp.sh",
          "bash scripts/stage3_bench_venv.sh",
          "python -m benchmax.cli selftest",
          "python -m benchmax.cli preflight",
          "python -m benchmax.cli run",
          "python -m benchmax.cli report --session 20261015T030427Z",
        ],
        note: "Runs inside WSL2 on a CUDA GPU. selftest validates the timing core against a mock endpoint first; report re-derives every table from results/raw/runs.jsonl.",
        source: "https://github.com/KunjShah95/benchmax/blob/main/docs/reproducible-run-plan.md",
      },
    },
  },
  {
    slug: "archmind-ai",
    video: "/videos/archmind-ai",
    title: "ArchMind AI",
    category: "Architecture Intelligence",
    status: "Live · No signup",
    icon: "smart_toy",
    description:
      "An AI staff architect for engineering teams. Submit a Mermaid or PlantUML diagram, an image, a PDF or a URL, and seven specialized agents score it across scalability, security, reliability, performance, cost, maintainability and observability, then simulate component failures, propose redesigns against blueprints like Cost Optimized or Multi-Region, and audit your Terraform, Kubernetes and OpenAPI specs.",
    summary:
      "Seven review agents that score, simulate failures, and propose redesigns, and still work with zero API keys.",
    stack: [
      "Python 3.12",
      "FastAPI",
      "React 18 + Vite",
      "Supabase",
      "Tailwind + shadcn/ui",
    ],
    metrics: [
      { value: "80%", label: "Coverage Gate In CI", accent: true },
      { value: "6", label: "Provider Fallbacks" },
      { value: "0", label: "Keys To Run" },
    ],
    body: "The whole architecture lifecycle in one pipeline: parse the diagram or vision input into a component graph, fan out to seven parallel scoring agents, aggregate severity-ranked findings into an overall score. From there it generates new designs from a plain-English prompt, projects p50/p95/p99 latency and cost across user tiers, traces cascade failures to estimate recovery time, and audits infrastructure-as-code against SOC 2, ISO 27001, GDPR, HIPAA and PCI DSS. A copilot answers questions against your own graph: what happens if Redis fails, can I remove Kafka.",
    challenges:
      "Seven agents means seven chances to return nothing when a provider rate-limits, and a review tool that fails on a bad API key is useless the first time someone opens it.",
    lessons:
      "Every failure path should end in a weaker answer, never an error page. A six-provider fallback chain (Groq, NVIDIA, OpenRouter, Gemini, Ollama, Hugging Face) sits in front of an 18-rule heuristic engine, so even with no API keys configured the product returns a scored baseline. A team can open it on a bad network day and still get something useful.",
    role: "Solo build: the seven-agent analysis pipeline, the Mermaid/PlantUML/vision parsing, the chaos simulator, the IaC and OpenAPI auditors, and the FastAPI and React applications.",
    evaluation:
      "Every pull request runs ruff and pytest on the backend with an 80% coverage floor that fails the build, plus ESLint, a tsc type-check, Vitest and a production build on the frontend. The tests exercise the fallback chain directly, because that is the part most likely to break.",
    limitations:
      "The scoring is only as good as what the seven agents were asked to weigh, so a dimension with no clear rubric produces confident output rather than a refusal. The heuristic engine that keeps the product alive without keys is deliberately shallow. It gives a baseline, not an audit. IaC auditing covers misconfiguration patterns, not whether the architecture itself is right.",
    github: "https://github.com/KunjShah95/archmind-ai",
    demo: "https://archmind-ai-topaz.vercel.app/",
  },
  {
    slug: "engineeros",
    video: "/videos/engineeros",
    title: "EngineerOS",
    category: "Agentic AI",
    status: "Live · 10+ DAU",
    icon: "hub",
    description:
      "One workspace for notes, tasks, projects and a knowledge graph, with semantic search and a multi-agent assistant that cites its sources.",
    summary:
      "AI-native workspace with a knowledge graph, pgvector semantic search, and a citation-backed multi-agent assistant.",
    stack: ["Next.js 14 RSC", "Supabase", "pgvector", "LangGraph", "Vercel Edge"],
    metrics: [
      { value: "10+", label: "Daily Users" },
      { value: "<200ms", label: "P95 Search" },
      { value: "<3s", label: "Agent Step" },
    ],
    body: "An AI-native workspace that unifies notes, tasks, projects, and a knowledge graph. Notes, tasks, and projects are nodes with real edges, so the assistant can traverse relationships instead of treating every record as an island.",
    challenges:
      "Local-first UX versus server-side intelligence, multi-agent state sync over Realtime, and predictable LLM costs across multi-step runs.",
    lessons:
      "Putting notes, tasks and projects in one database was the easy part. Most of the work went into giving the assistant the links between them, and keeping the interface fast by doing the AI work on the server.",
    role: "Solo build: product, schema and row-level security, retrieval, the assistant and the GitHub integration.",
    evaluation:
      "The retrieval eval runs 20 typed queries (paraphrase, exact, mixed) over a 22-document corpus in which 14 documents are deliberate distractors; the first 8-document version scored 100% recall@3 for every strategy, so it measured nothing. Keyword scored 82.5% recall@1 and 92.5% MRR; equal-weight hybrid scored worse (72.5% and 86.7%) until the semantic leg was down-weighted to 0.35. Regression tests assert those floors, so a ranking change that degrades them fails CI alongside lint, typecheck and Vitest.",
    limitations:
      "The eval's semantic leg is a bag-of-words stand-in for a real embedder, so it cannot show what hybrid retrieval is worth; with no API key the product defaults to keyword-only, which is what the numbers support. The assistant answers over retrieved chunks rather than reasoning across the graph, and read-only viewer enforcement for team workspaces is still being swept through.",
    demo: "https://engineeros-delta.vercel.app/",
    github: "https://github.com/KunjShah95/EngineerOS",
  },
  {
    slug: "estate360",
    video: "/videos/estate360",
    title: "Estate360",
    category: "Agentic AI CRM",
    status: "Production",
    icon: "architecture",
    description:
      "Multi-tenant real-estate CRM for builders and brokerages: lead capture, kanban deals, tower/floor/unit inventory, cost sheets, bookings, milestone payments with UPI reconciliation, and a token-scoped buyer portal.",
    summary:
      "Multi-tenant real-estate CRM with test-enforced tenant isolation, milestone payment collection, and grounded document Q&A per workspace.",
    stack: [
      "Next.js 16",
      "Prisma 7",
      "PostgreSQL + pgvector",
      "NextAuth v5",
      "Tailwind v4",
    ],
    metrics: [
      { value: "3", label: "Tenant-Scope Test Gates", accent: true },
      { value: "7", label: "AI Surfaces" },
      { value: "4", label: "LLM Fallbacks" },
    ],
    body: "The whole sales lifecycle on a shared schema where every query is scoped by workspaceId: lead → contact → deal → site visit → unit → cost sheet and payment plan → booking → milestone collection → documents → reporting. The AI layer sits on top of that rather than beside it, with next-best-action, call analysis, revenue and collections forecasting, and a workspace-wide /ask grounded in the tenant's own rows and documents.",
    challenges:
      "Isolation that survives a forgotten filter, a payment engine where a webhook can arrive twice, and a RAG layer that must answer from one customer's documents without ever seeing another's.",
    lessons:
      "Scoping every query by workspaceId is necessary but not sufficient, and RLS that is merely enabled proves nothing: the app connects as a role that owns every table and carries BYPASSRLS, so policies are skipped whether or not they exist. Until a role that respects RLS is in place, the honest backstop is a test that fails the build on any unscoped query. And embeddings from different providers are not comparable, so switching the embedder has to force a reindex.",
    role: "Solo build: schema, auth and multi-tenancy, the payment and booking engine, the RAG layer and deployment.",
    evaluation:
      "A test enforces tenant isolation, so it doesn't depend on someone catching it in review. The tenant-scope guard test scans every tenant-model call site in app/, lib/ and modules/ and fails if one lacks a workspaceId predicate, with exceptions registered alongside a checkable reason; two more tests assert that every tenant read path has a recorded broker-visibility decision and that the broker predicate actually reaches Prisma. Vitest covers units and Playwright covers end-to-end flows.",
    limitations:
      "Query scoping is the only deployed isolation layer. Postgres RLS is enabled and 31 policies are written, but they stay inert until the app moves to a NOBYPASSRLS role, a switch gated by a script that refuses to proceed until its checks pass. Advanced retrieval strategies (HyDE, hierarchical, query expansion) are opt-in and not yet evaluated.",
    demo: "https://agentic-crm-henna.vercel.app/",
    github: "https://github.com/KunjShah95/agentic-crm",
  },
  {
    slug: "lattice",
    video: "/videos/lattice",
    title: "Lattice",
    category: "AI Infrastructure Index",
    status: "Live",
    icon: "tag",
    description:
      "A curated, stack-ordered index of the infrastructure behind production AI systems: 112 tools across 9 layers, a page per tool, head-to-head comparisons, and 11 essays on the architectural decisions behind them.",
    summary:
      "Stack-ordered index of 112 AI infrastructure tools with per-tool pages, comparisons, essays, and build-time staleness guards.",
    stack: ["Next.js 16", "React 19", "MDX", "Tailwind v4", "Cloudflare Workers"],
    metrics: [
      { value: "112", label: "Tools Indexed", accent: true },
      { value: "152", label: "Pages Built" },
      { value: "134", label: "Unit Tests" },
    ],
    body: "Ordered by where a tool sits in a real system rather than by popularity: serving, routing, retrieval, fine-tuning, agents, orchestration, guardrails, prompts, evals. The facts about a tool (deployment, licence, cost) live apart from its link, and the build throws if either exists without the other, so a wrong licence can be corrected without touching prose.",
    challenges:
      "Reference content rots. Licence, cost, and deployment claims are the fastest-decaying facts in any tool index, and a confident stale one is worse than no entry.",
    lessons:
      "Rendering 152 pages was easy. Most of the work went into making wrong facts fail the build. Coverage is asserted in both directions, stale licence data fails the build, and comparisons resolve tools by name against the dataset so a page cannot drift from the index.",
    demo: "https://lattice.kunjshah.in",
    github: "https://github.com/KunjShah95/lattice",
  },
  {
    slug: "offerguard-ai",
    video: "/videos/offerguard-ai",
    title: "OfferGuard AI",
    category: "AI Career Platform",
    status: "Live",
    icon: "shield_person",
    description:
      "Paste a JD, offer, or recruiter chat and get toxicity, burnout, salary-fairness, ghost-hiring, and negotiation analysis in under three seconds.",
    summary:
      "Multi-provider offer analysis across toxicity, burnout, salary fairness, and negotiation leverage.",
    stack: ["TanStack Start", "React 19", "Groq", "Firebase", "Tailwind"],
    metrics: [
      { value: "<3s", label: "End to End" },
      { value: "87%", label: "Model Agreement" },
      { value: "3", label: "Providers" },
    ],
    body: "A multi-provider orchestration pipeline (triage, then a deep analyzer, then a cross-check validator with chain-of-thought negotiation strategy) turns a job offer into an actionable brief in seconds instead of hours.",
    challenges:
      "False positives cost people real jobs, and the three providers disagree often enough to need a cross-check stage rather than a single verdict.",
    demo: "https://offerchecker-pi.vercel.app/",
    github: "https://github.com/KunjShah95/reverseinterview",
  },
  {
    slug: "equitylens",
    title: "EquityLens",
    category: "AI Fairness Auditing",
    status: "Production",
    icon: "balance",
    description:
      "EquityLens: healthcare fairness auditing - demographic parity, equalized odds and calibration across groups, with causal inference and drift detection.",
    summary:
      "Fairness auditing for clinical AI: parity, calibration, and drift across demographic groups.",
    stack: ["React", "FastAPI", "PostgreSQL", "TensorFlow"],
    metrics: [
      { value: "23%", label: "Bias Gap Found", accent: true },
      { value: "10×", label: "Audit Speedup" },
      { value: "3 wks→4h", label: "Audit Time" },
    ],
    body: "A production fairness audit across intersectional demographic slices, with Pareto frontier plots and automatic drift detection. Built for EU AI Act, NIST AI RMF, and ISO 25059 compliance review ahead of pre-market clinical evaluation.",
    lessons:
      "Teams skip a fairness review that takes three weeks. At four hours, they run it.",
    github: "https://github.com/KunjShah95/EquityLens",
  },
  {
    slug: "learnai",
    video: "/videos/learnai",
    title: "LearnAI",
    category: "Education AI",
    status: "Live",
    icon: "psychology_alt",
    description:
      "Adaptive learning platform with conversational tutoring, multi-provider LLM orchestration, and proficiency estimation via spaced repetition.",
    summary:
      "Adaptive tutoring with proficiency estimation and multi-provider model fallback.",
    stack: ["Next.js", "Firebase", "Supabase", "Gemini"],
    metrics: [
      { value: "+45%", label: "Quiz Completion", accent: true },
      { value: "4.2/5", label: "Satisfaction" },
      { value: "99.7%", label: "Uptime" },
    ],
    body: "Five adaptive difficulty levels with a multi-provider fallback chain across Gemini, GPT, and Claude, so a provider outage degrades quality rather than taking the product down.",
    demo: "https://intelligent-learning-assistant.vercel.app/",
    github: "https://github.com/KunjShah95/intelligent-learning-assistant",
  },
  {
    slug: "smartflow-ai",
    video: "/videos/smartflow-ai",
    title: "SmartFlow AI",
    category: "Crowd Intelligence",
    status: "Beta",
    icon: "cloud_sync",
    description:
      "Real-time crowd monitoring with live heatmaps, wait-time prediction, and routing recommendations.",
    summary:
      "Real-time crowd monitoring: heatmaps, wait-time forecasting, and routing advice.",
    stack: ["Next.js 15", "TypeScript", "Firebase", "Firestore"],
    metrics: [
      { value: "94%", label: "Accuracy" },
      { value: "<500ms", label: "Latency" },
      { value: "24h", label: "Window" },
    ],
    body: "Real-time ingestion into Firestore with time-series forecasting and heatmap rendering. A hybrid statistical + ML approach beats pure ML once the data gets noisy.",
    demo: "https://ps-1-eight.vercel.app/",
    github: "https://github.com/KunjShah95/Smart-flow-ai",
  },
  {
    slug: "sentinel-cli",
    video: "/videos/sentinel-cli",
    title: "SENTINEL CLI",
    category: "Security Automation",
    status: "Open Source",
    icon: "terminal",
    description:
      "Automated security auditor that unifies 13+ analyzers into a single CLI workflow with cross-tool correlation and plain-language LLM summaries.",
    summary: "13+ security analyzers unified into one CLI with correlated findings.",
    stack: ["Node.js", "TypeScript", "LLM", "Docker"],
    metrics: [
      { value: "13+", label: "Analyzers" },
      { value: "70%", label: "Audit Cut", accent: true },
      { value: "~40%", label: "FPR Cut" },
    ],
    body: "Pluggable analyzers emit a unified schema so findings correlate across tools instead of landing in separate reports, with an LLM pass that explains the result in plain language.",
    demo: "https://sentinel-cli.vercel.app/",
    github: "https://github.com/KunjShah95/SENTINEL-CLI",
  },
  {
    slug: "railway-inspection",
    title: "Computer Vision for Railway Inspection",
    category: "Computer Vision",
    status: "Deployed",
    icon: "memory",
    description:
      "Computer vision for railway inspection: real-time defect detection with YOLOv8, a TensorRT INT8 engine and hand-written CUDA kernels on Jetson Orin. 98.7% accuracy.",
    summary:
      "Sub-100ms defect detection on Jetson Orin with a custom INT8 TensorRT engine.",
    stack: ["C++", "OpenCV", "YOLOv8", "CUDA", "TensorRT"],
    metrics: [
      { value: "98.7%", label: "Accuracy", accent: true },
      { value: "4.2×", label: "vs Manual" },
      { value: "<100ms", label: "End to End" },
    ],
    body: "TensorRT ONNX engine with INT8 quantization-aware training, GStreamer hardware-accelerated decode, and hand-written CUDA kernels. Histogram equalization handles the low-light and motion-blur conditions on real track footage.",
    lessons:
      "INT8 quantization-aware training ran 2× faster than the FP16 baseline and kept the accuracy.",
    github: "https://github.com/KunjShah95/ai-railway",
  },
  {
    slug: "gap-miner",
    title: "GAP Miner",
    category: "AI Research",
    status: "Beta",
    icon: "content_copy",
    description:
      "Full-stack skill gap analyzer: semantic extraction pipelines over vectorized market data produce gap-versus-demand curves for career roadmaps.",
    summary: "Semantic market analysis that cuts roadmap generation from 10 days to 15 seconds.",
    stack: ["Llama-3", "LangChain", "FastAPI", "React", "ChromaDB"],
    metrics: [
      { value: "15s", label: "Roadmap Gen", accent: true },
      { value: "99.98%", label: "Time Saved" },
      { value: "0.92", label: "F1 Score" },
    ],
    body: "A semantic extraction pipeline over ChromaDB-vectorized market data, comparing supply against demand curves to surface the gaps worth closing.",
    github: "https://github.com/KunjShah95/gapminer",
  },
  {
    slug: "upi-fraud-guard",
    title: "UPI Fraud Guard",
    category: "Applied ML",
    status: "Stable",
    icon: "verified_user",
    description:
      "Real-time UPI fraud detection over amount velocity, merchant diversity, geolocation entropy, and time-of-day features, with a moving threshold for a 0.01% base rate.",
    summary: "Sub-100ms fraud scoring tuned for a punishing 0.01% base rate.",
    stack: ["Scikit-Learn", "XGBoost", "Pandas", "Flask"],
    metrics: [
      { value: "88%", label: "Detection" },
      { value: "<0.1%", label: "False Positive", accent: true },
      { value: "<100ms", label: "Scoring" },
    ],
    body: "Feature engineering over transaction velocity and behavioral entropy, paired with a threshold-moving strategy so the classifier stays useful at a fraud rate of one in ten thousand.",
    github: "https://github.com/KunjShah95/UPI-FRAUD-DETECTION-SYSTEM",
  },
  {
    slug: "minbpe-tokenizer",
    title: "MinBPE Tokenizer",
    category: "LLM Core",
    status: "Research",
    icon: "hub",
    description:
      "Byte Pair Encoding implemented from scratch in pure Python, replicating tiktoken's core with byte fallbacks and a custom vocabulary tuned on technical corpora.",
    summary: "A from-scratch BPE tokenizer with a custom technical vocabulary.",
    stack: ["Python", "NLP", "tiktoken", "Algorithms"],
    metrics: [
      { value: "15%", label: "Token Reduction", accent: true },
      { value: "~50K", label: "Merges" },
      { value: "~2×", label: "Slower" },
    ],
    body: "GPT-2/4 regex pre-tokenization, byte-level fallbacks, and a vocabulary retrained on technical text, trading pure-Python speed for a measurable drop in token count on domain corpora.",
    github: "https://github.com/KunjShah95/TOKENIZER-FROM-SCRATCH",
  },
] as const;

export const otherBuilds = [
  {
    icon: "school",
    title: "LearnAI adaptive tutor",
    body: "Multi-provider tutoring with proficiency estimation",
  },
  {
    icon: "verified_user",
    title: "SENTINEL CLI Red-Team Runner",
    body: "13+ analyzers, unified security audit schema",
  },
  {
    icon: "speed",
    title: "Ollama Token-Calculation Proposal",
    body: "Issue #15639: cut wasted inference",
  },
] as const;

/* ----------------------------------------------------------------- Writing */

/* The essay archive lives in lib/essays.ts, not here.

   It used to be a list of eleven titles in this file, but none of those
   posts were ever published: the Medium profile does not contain them, so
   every page that linked to one resolved to a redirect and no crawler
   could find a single citable article. The archive is now a committed
   snapshot of the essays that exist, with their full bodies, refreshed
   from the feed with `npm run sync:essays`. */


/* -------------------------------------------------------------- Experience */

export type Job = {
  company: string;
  role: string;
  period: string;
  kind: string;
  description: string;
  skills: readonly string[];
  live?: boolean;
};

export const jobs: readonly Job[] = [
  {
    company: "Ideaboat",
    role: "Full Stack AI Engineer Intern",
    period: "Jul 2026 - Nov 2026",
    kind: "Full Stack · AI/ML",
    description:
      "Built AI/ML features in production Python and FastAPI services with React and Node frontends, database design, deployment, and third-party integrations.",
    skills: ["Python", "FastAPI", "React", "Node.js", "PostgreSQL", "Deploy"],
  },
  {
    company: "PHAZE_AI",
    role: "Automation Intern",
    period: "Dec 2025 - Feb 2026",
    kind: "Agents · Automation",
    description:
      "Automated high-scale enterprise workflows using multi-agent systems and agentic reasoning, integrating AI models into full-stack production pipelines.",
    skills: ["Python", "Agents", "Full Stack", "Automation"],
  },
  {
    company: "Open Source",
    role: "Contributor",
    period: "2025 - Present",
    kind: `OWASP · Microsoft · ${githubClaimFloors.externalRepos} repos`,
    description: openSourceSummary(),
    skills: ["AI Security", "CI/CD", "Docs", "Inference"],
    live: true,
  },
] as const;

/**
 * Stable anchor for a role on /experience.
 *
 * Used by both the timeline and the page's JSON-LD, so a machine-readable
 * `OrganizationRole` and the visible card point at the same fragment.
 */
export function roleAnchor(company: string): string {
  return `role-${company
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")}`;
}

export const impactMetrics = [
  { value: githubClaimFloorsLabel(), label: "PRs Merged" },
  { value: String(githubClaimFloors.resolvedIssues), label: "Issues Resolved" },
  { value: `${githubClaimFloors.externalRepos}+`, label: "Repos" },
] as const;

/**
 * The one sentence the site uses to describe the open-source body of work.
 *
 * Takes live numbers when a caller has them, so the same sentence in the JSON
 * export and in page metadata can never quote a different count than the page
 * body. Called with no argument it falls back to the verified floors.
 */
export function openSourceSummary(
  claims: {
    mergedPullRequests: number;
    resolvedIssues: number;
    externalRepos: number;
  } = githubClaimFloors,
): string {
  return `${claims.mergedPullRequests} merged pull requests, ${claims.resolvedIssues} issues resolved, and ${claims.externalRepos} external codebases, including merged work in the OWASP agent-security harness and Microsoft AI-Engineering-Coach.`;
}

/* ------------------------------------------------------- Open source detail */

export type Contribution = {
  org: string;
  label: string;
  title: string;
  kind: "merged" | "proposed";
  /**
   * Category badge. Uses the same vocabulary as the inferred live PR types
   * (`PullRequestKind`) so the two lists read as one system. `issue` is extra,
   * for reported defects that are not pull requests at all.
   */
  tag: "feat" | "fix" | "docs" | "refactor" | "test" | "perf" | "ci" | "security" | "issue";
  url: string;
  notable?: boolean;
  /** Long-form write-up for the contributions worth explaining. */
  caseStudy?: {
    problem: string;
    change: string;
    why: string;
    /** Diff size as merged, e.g. "+127 / -45 across 2 files". */
    size?: string;
    /** ISO date the PR merged. */
    merged?: string;
  };
};

export const contributions: readonly Contribution[] = [
  {
    org: "OWASP/Agent-Security-Regression-Harness",
    label: "OWASP",
    title:
      "Security regression workflow + goal-hijack API-key-extraction scenario for agent testing.",
    kind: "merged",
    tag: "security",
    url: "https://github.com/OWASP/Agent-Security-Regression-Harness/pull/109",
    notable: true,
    caseStudy: {
      problem:
        "The harness shipped a GitHub Actions workflow only as a copy-paste example under docs/. The repository's own CI ran pytest and nothing else, so none of its 19 bundled attack scenarios were validated on a pull request.",
      change:
        "Split CI into two parallel jobs: the existing pytest job and a new security-regression job that validates every scenario YAML, runs trace-based checks against goal-hijack, outbound-email-exfiltration and cross-session memory-leak scenarios (with both a clean and a leaking trace), and dry-runs the scenarios that have no trace fixtures yet. Artifacts upload on every run, and the docs now describe the committed workflow.",
      why:
        "A security harness that never runs its own scenarios can regress silently. The job needs no credentials, since every check uses a recorded trace or a dry run, so it also runs on forks and external PRs.",
      size: "+127 / -45 across 2 files",
      merged: "2026-05-17",
    },
  },
  {
    org: "microsoft/AI-Engineering-Coach",
    label: "Microsoft",
    title: "AGENTS.md worker + trust-flow documentation for the AI engineering coach.",
    kind: "merged",
    tag: "docs",
    url: "https://github.com/microsoft/AI-Engineering-Coach/pull/50",
    notable: true,
    caseStudy: {
      problem:
        "Coding agents working in the repository had no canonical AGENTS.md notes for its three worker subsystems or for the lifecycle of locally trusted rules, so they had to infer both from scattered source and docs.",
      change:
        "Added AGENTS.md notes covering the three workers and the local-rule trust flow, linking out to the existing anti-pattern and rule-editor documentation rather than duplicating it.",
      why:
        "AGENTS.md is what an agent reads before touching a codebase. Pointing it at the source material keeps the notes short and stops them drifting from the docs they summarise.",
      size: "+37 across 1 file",
      merged: "2026-05-25",
    },
  },
  {
    org: "ollama/ollama",
    label: "Ollama",
    title:
      "Proposed token-calculation support with UI display to cut wasted inference.",
    kind: "proposed",
    tag: "feat",
    url: "https://github.com/ollama/ollama/issues/15639",
    notable: true,
  },
  {
    org: "Lavina-korani/edupulse-final",
    label: "EduPulse",
    title: "RBAC, real-time messaging, i18n/RTL, global search, 10+ merged PRs.",
    kind: "merged",
    tag: "feat",
    // A list URL would work, but a reviewer checking "10+ merged PRs" wants a
    // single PR they can open and read, so the link points at one of them.
    url: "https://github.com/Lavina-korani/edupulse-final/pull/29",
  },
  {
    org: "Abhash-Chakraborty/Find",
    label: "Find",
    title:
      "PR issue-ownership triage gate (CI) + user-feedback loops for person grouping.",
    kind: "merged",
    tag: "ci",
    url: "https://github.com/Abhash-Chakraborty/Find/pull/225",
    caseStudy: {
      problem:
        "During an open-source programme, PRs were arriving without a linked issue, or from someone other than the issue's assignee, and maintainers were triaging ownership by hand.",
      change:
        "A GitHub Actions gate that labels every opened or updated PR do-not-merge, keeps needs-linked-issue in sync, and assigns the PR to its author only when a linked issue exists and that same author holds it. Dependabot PRs are exempt and labelled as dependencies; issue lookups are capped and missing references ignored, so the workflow cannot wedge.",
      why:
        "It narrows what a maintainer has to check without taking the decision away: the gate never closes a PR and never removes do-not-merge itself. A dry-run checklist ships with it, and the script was syntax-checked with node --check before merge.",
      size: "+178 / -11 across 2 files",
      merged: "2026-05-22",
    },
  },
  {
    org: "microsoft/vscode",
    label: "VS Code",
    title:
      "Reported multi-provider model selection gap (OpenAI / Gemini / Ollama).",
    kind: "proposed",
    tag: "issue",
    url: "https://github.com/microsoft/vscode/issues?q=author%3AKunjShah95",
  },
] as const;

/**
 * Only merged pull requests.
 *
 * Open issues and proposals are real activity but they aren't contributions
 * yet — nothing landed upstream. The portfolio showcases `this` so every row
 * links to work that was actually accepted and merged.
 */
export const mergedContributions = contributions.filter(
  (c) => c.kind === "merged",
);

/** Opened issues and unmerged proposals, kept for the data layer only. */
export const proposedContributions = contributions.filter(
  (c) => c.kind !== "merged",
);

/* ------------------------------------------------------------------- Skills */

export const skillGroups = [
  {
    key: "fullstack",
    title: "Full Stack AI",
    icon: "devices",
    description:
      "Web apps with the model built in: API, database and interface shipped together.",
    skills: ["React / Next.js", "FastAPI / Python", "PostgreSQL", "API Architecture"],
  },
  {
    key: "agents",
    title: "Applied ML & Automation",
    icon: "hub",
    description:
      "LLM workflows that call tools, check their own output, and hand off to a human when unsure.",
    skills: ["LangChain / CrewAI", "Agentic Workflows", "RAG Pipelines", "Scraping"],
  },
  {
    key: "core",
    title: "Models & Vision",
    icon: "memory",
    description:
      "Training and tuning models for vision, language and prediction, then making them fast enough to serve.",
    skills: ["PyTorch / CUDA", "YOLOv8 / OpenCV", "Transformers / NLP", "Scikit-Learn"],
  },
  {
    key: "infra",
    title: "Infrastructure & Dev",
    icon: "cloud_sync",
    description:
      "Containers, CI/CD and deployment, so the model runs the same in production as on a laptop.",
    skills: ["Docker / Kubernetes", "Git / GitHub Actions", "Linux", "Cloud Deploy"],
  },
] as const;

export const stackTags = [
  "PyTorch",
  "LangGraph",
  "CrewAI",
  "OpenAI",
  "Llama-3",
  "Hugging Face",
  "ChromaDB",
  "Pinecone",
  "FastAPI",
  "Python",
  "PostgreSQL",
  "Redis",
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind",
  "Docker",
  "Vercel",
  "AWS",
  "Supabase",
] as const;

/**
 * Full inventory, one row per discipline. `category` drives the filter tabs on
 * /skills — each row carries exactly one, so filtering selects a subset of
 * rows rather than re-shaping the data.
 */
export const stackCategories = [
  { id: "all", label: "All" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "aiml", label: "AI & ML" },
  { id: "data", label: "Data" },
  { id: "infra", label: "Infrastructure" },
  { id: "vision", label: "Vision" },
] as const;

export type StackCategory = (typeof stackCategories)[number]["id"];

export const stackInventory: readonly {
  title: string;
  icon: IconName;
  category: Exclude<StackCategory, "all">;
  items: readonly string[];
}[] = [
  {
    title: "Languages",
    icon: "code_blocks",
    category: "frontend",
    items: ["Python", "TypeScript", "JavaScript", "C++"],
  },
  {
    title: "Frontend",
    icon: "devices",
    category: "frontend",
    items: ["React", "Next.js 15", "Vite", "Tailwind"],
  },
  {
    title: "Backend",
    icon: "terminal",
    category: "backend",
    items: ["FastAPI", "Node.js", "Flask", "Streamlit"],
  },
  {
    title: "AI & ML",
    icon: "hub",
    category: "aiml",
    items: [
      "GPT-4",
      "Claude",
      "Gemini",
      "Llama",
      "Groq",
      "Ollama",
      "LangGraph",
      "CrewAI",
      "PyTorch",
      "XGBoost",
    ],
  },
  {
    title: "Data",
    icon: "content_copy",
    category: "data",
    items: [
      "PostgreSQL",
      "pgvector",
      "ChromaDB",
      "Firebase",
      "Supabase",
      "Redis",
    ],
  },
  {
    title: "Infrastructure",
    icon: "cloud_sync",
    category: "infra",
    items: [
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "Vercel",
      "Cloudflare",
      "Render",
    ],
  },
  {
    title: "Computer Vision",
    icon: "memory",
    category: "vision",
    items: ["YOLOv8", "CUDA", "TensorRT", "GStreamer", "OpenCV"],
  },
];

/**
 * Statuses that mean the project was not shipped to users: a benchmark, a
 * from-scratch learning build, a design. They still count as built.
 */
const NOT_SHIPPED = /^(Research|Architecture)\b/;

/**
 * The one place the site's project counts come from. "Built" is every case
 * study; "shipped" excludes research and architecture work. Copy used to mix
 * "17-plus shipped" with "eighteen systems shipped" on /projects, which a reviewer reads
 * as an inflated number.
 */
export const systemCounts = {
  built: projects.length,
  shipped: projects.filter((project) => !NOT_SHIPPED.test(project.status)).length,
} as const;

export const metrics = [
  { value: String(systemCounts.built), label: "Systems Built" },
  { value: githubClaimFloorsLabel(), label: "Merged PRs" },
  { value: "4×", label: "Hack Finals" },
] as const;

/* ---------------------------------------------------------------- Education */

export const education = {
  institution: "Indus University",
  /** The university's own site, linked from the education pages. */
  url: "https://indusuni.ac.in",
  degree: "B.Tech Computer Science",
  year: "4th Year",
  period: "2023 - 2027",
  specialization: "AI/ML Integration & Automation",
  location: "Ahmedabad, India",
  summary:
    "Final-year B.Tech in Computer Science, specialising in AI/ML integration and automation.",
  coursework: [
    "Deep Learning",
    "Computer Vision",
    "Natural Language Processing",
    "Distributed Systems",
    "Cloud Deployment",
  ],
} as const;

/* --------------------------------------------------------------- Hackathons */

export type Hackathon = {
  title: string;
  event: string;
  year: number;
  placement: "Finalist" | "Participant";
  team: string;
  description: string;
};

export const hackathons: readonly Hackathon[] = [
  {
    title: "Autonomous Hacks",
    event: "Autonomous Hacks",
    year: 2026,
    placement: "Finalist",
    team: "Solo",
    description:
      "Selected out of 2000+ teams in the online round, and from 300+ teams in the offline final. Built an autonomous AI system end-to-end in 48 hours.",
  },
  {
    title: "Odoo x Adani Hackathon",
    event: "Odoo x Adani",
    year: 2026,
    placement: "Finalist",
    team: "4",
    description:
      "Selected for the final round out of 100+ teams in the Odoo Adani Hackathon.",
  },
  {
    title: "AIDTM Hackathon",
    event: "AIDTM",
    year: 2026,
    placement: "Participant",
    team: "3",
    description: "Participated in the AIDTM Hackathon organized by Adani.",
  },
  {
    title: "AMD Slingshot",
    event: "AMD Slingshot",
    year: 2026,
    placement: "Participant",
    team: "2",
    description: "Participated in the AMD Slingshot hackathon challenge.",
  },
  {
    title: "Odoo Gandhinagar",
    event: "Odoo Gandhinagar",
    year: 2025,
    placement: "Finalist",
    team: "3",
    description:
      "Selected for the final round out of 350+ teams at Odoo Gandhinagar.",
  },
  {
    title: "Smart India Hackathon",
    event: "SIH",
    year: 2025,
    placement: "Finalist",
    team: "6",
    description: "Qualified as a finalist at the college-level SIH hackathon.",
  },
  {
    title: "Walmart Hackathon",
    event: "Walmart",
    year: 2025,
    placement: "Participant",
    team: "3",
    description: "Participated in the Walmart innovation hackathon challenge.",
  },
  {
    title: "Google Agentic AI Hackathon",
    event: "Google",
    year: 2025,
    placement: "Participant",
    team: "2",
    description: "Participated in the Google Agentic AI Hackathon.",
  },
  {
    title: "Yorkie Hackathon",
    event: "Yorkie",
    year: 2025,
    placement: "Participant",
    team: "2",
    description: "Participated in the Yorkie Hackathon 2025.",
  },
  {
    title: "Open Source Workshop",
    event: "Community",
    year: 2025,
    placement: "Participant",
    team: "Community",
    description:
      "Participated in an open source workshop and collaborative community sessions.",
  },
] as const;

/* --------------------------------------------------------------------- Labs */

export type Lab = {
  id: string;
  title: string;
  status: "Stable" | "Beta" | "Experimental" | "Building";
  description: string;
  stack: readonly string[];
  url?: string;
};

export const labs: readonly Lab[] = [
  {
    id: "L01",
    title: "Synthetic Memory",
    status: "Stable",
    description:
      "Memory for long-running agents. Recent events sit in a buffer that fades over time, older state is compressed into summaries, and checkpoints let a crashed run pick up where it stopped.",
    stack: ["Redis", "Vector DB", "pgvector", "LLM"],
  },
  {
    id: "L02",
    title: "Neural Protocol",
    status: "Beta",
    description:
      "A shared protocol for agents to work together. Each agent says what it can do, tasks are split into explicit contracts, results are merged, and failures are passed up the chain so they don't get lost.",
    stack: ["gRPC", "Protobuf", "Python", "asyncio"],
  },
  {
    id: "L03",
    title: "Context Window Optimizer",
    status: "Experimental",
    description:
      "Keeps long agent sessions under the context limit. Text is chunked by meaning and scored on how recent and relevant it is; the lowest-scoring parts are dropped or summarised first.",
    stack: ["llama.cpp", "Semantic Chunking", "Python"],
  },
  {
    id: "L04",
    title: "Building My Own Vector DB",
    status: "Building",
    description:
      "A vector database written from scratch: 9 ANN algorithms (HNSW, IVF, PQ, Int8, LSH, KD-Tree, VP-Tree, BM25, Hybrid RRF), a cost-based query planner, WAL with fsync durability, background compaction, distributed scatter-gather, and row-level RBAC. Multimodal ingestion, cross-encoder RAG, OpenAI-compatible endpoints, and GPU-accelerated indexing via CuPy and Numba.",
    stack: ["FastAPI", "HNSW", "PostgreSQL", "CLIP", "gRPC", "Kubernetes"],
    url: "https://github.com/KunjShah01/BUILDING-MY-OWN-VECTOR-DB",
  },
  {
    id: "L05",
    title: "Building My Own GPT-2",
    status: "Building",
    description:
      "Reimplementing GPT-2 from first principles following the nanoGPT curriculum, character-level tokenization, causal self-attention, multi-head attention, the full transformer block, then byte-pair encoding and training on Tiny Shakespeare.",
    stack: ["PyTorch", "Python", "CUDA", "Attention", "BPE"],
    url: "https://github.com/KunjShah01/transformers",
  },
  {
    id: "L06",
    title: "MinBPE",
    status: "Stable",
    description:
      "Pure Python byte-pair encoding replicating tiktoken's core, with GPT-2/4 regex pre-tokenization, byte fallbacks, and a custom vocabulary trained on technical corpora.",
    stack: ["Python", "tiktoken", "NLP"],
    url: "https://github.com/KunjShah95/TOKENIZER-FROM-SCRATCH",
  },
] as const;

/* ------------------------------------------------------- Services & pricing */

/**
 * What I sell, in the buyer's words.
 *
 * `problem` is the sentence a prospect recognises as their own situation,
 * `deliverable` is what actually lands, and `proof` is the shipped system
 * that backs the claim. Technology lives in `stack` only so it can be
 * inspected — it never leads, because nobody hires a stack, they hire an
 * outcome.
 */
export const services = [
  {
    problem: "Your agent says the task is done. Your database disagrees.",
    title: "Agents that check their own work",
    icon: "hub",
    iconClass: "text-secondary",
    deliverable:
      "An agent pipeline that compares every step against your app's real state before trusting it, and hands the task to a person when its confidence drops.",
    proof: "In the published Walkcast Lab run, 3 of 4 agent success claims were false. The harness flagged all three.",
    stack: ["LangGraph", "CrewAI", "Playwright", "Tool use"],
    pill: "Agents",
    cta: "Discuss an agent build",
  },
  {
    problem: "The answer is somewhere in your documents. Nobody can find it.",
    title: "Search and RAG over your own documents",
    icon: "content_copy",
    iconClass: "text-accent-emerald",
    deliverable:
      "Search across your files that cites a source for every answer, scored against a set of real questions so you know the recall before launch.",
    proof: "EngineerOS runs a 20-question retrieval test in CI. If recall drops below its floor, the build fails.",
    stack: ["pgvector", "BM25", "Cross-encoder re-ranking"],
    pill: "RAG",
    cta: "Discuss a RAG system",
  },
  {
    problem: "You have a prototype. You need a product people can log into.",
    title: "Full-stack AI apps, built and deployed",
    icon: "devices",
    iconClass: "text-on-tertiary-container",
    deliverable:
      "Database, API, interface and deployment in one build, with backup model providers so one provider's outage never takes your product offline.",
    proof: `${systemCounts.shipped} systems shipped to users, including a multi-tenant CRM where a test fails the build if any query could read another customer's data.`,
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Multi-provider fallback"],
    pill: "Full Stack",
    cta: "Discuss a build",
  },
  {
    problem: "Your model bill grows every month and nobody can say why.",
    title: "LLM cost and architecture review",
    icon: "verified_user",
    iconClass: "text-on-tertiary-container",
    deliverable:
      "A read of where the spend goes, then a router that sends easy requests to small models and saves the large ones for hard reasoning.",
    proof: "Complexity-based routing cut API spend 65% and added under 200ms per request.",
    stack: ["Model routing", "Semantic caching", "Quantization"],
    pill: "Advisory",
    cta: "Request a review",
  },
  {
    problem: "Defect detection has to run in the field, on the device.",
    title: "Computer vision on edge hardware",
    icon: "memory",
    iconClass: "text-primary",
    deliverable:
      "Detection models quantized to INT8 and tuned for Jetson-class hardware, so inference runs on the device in under 100ms.",
    proof: "98.7% accuracy at 4.2x manual inspection speed on real railway track footage.",
    stack: ["YOLOv8", "TensorRT", "CUDA", "GStreamer"],
    pill: "Computer Vision",
    cta: "Discuss a vision pipeline",
  },
] as const;

/* ------------------------------------------------------- How a pilot runs */

/**
 * The four steps of a fixed-scope project, in the order a client meets them.
 * Every term here is the published one from /pricing.md, so the page and the
 * rate card cannot disagree.
 */
export const pilotSteps = [
  {
    number: "01",
    title: "Intro call",
    meta: "15 minutes, free",
    body: "You explain the problem and what done looks like. I ask about your data, your users and your deadline.",
  },
  {
    number: "02",
    title: "Written scope",
    meta: "Fixed price in INR",
    body: "Deliverables, timeline and price, quoted in writing. Nothing starts until you approve it.",
  },
  {
    number: "03",
    title: "Build",
    meta: "2 to 4 weeks",
    body: "Code goes into your repository and your cloud from the first commit. 40% upfront, the rest on delivery.",
  },
  {
    number: "04",
    title: "Handover",
    meta: "2 revision rounds",
    body: "Deployed, tested and logged, with a handoff doc your team can run it from.",
  },
] as const;

/** Fixed-scope price bands for a first project. Quotes come after scoping. */
export const pricingTiers = [
  {
    name: "Website and lead capture",
    price: "₹10,000–20,000",
    body: "A site and lead-capture setup for a business that needs to start collecting inquiries.",
    featured: false,
  },
  {
    name: "AI workflow automation",
    price: "₹15,000–35,000",
    body: "One manual workflow your team repeats every week, handled by an agent that checks its own output.",
    featured: false,
  },
  {
    name: "AI product or MVP",
    price: "₹25,000–60,000+",
    body: "A full-stack AI product from database to deployment, with agents, search or both, ready for real users.",
    featured: true,
  },
] as const;

/** What every fixed-scope project includes, whatever the tier. */
export const pricingIncludes = [
  "Free 15-minute intro call",
  "Code in your repo, owned by you",
  "Tests, logging and a handoff doc",
  "2 rounds of revisions",
] as const;

/** The objections a client raises before writing, answered plainly. */
export const clientFaqs = [
  {
    question: "You're still a student. Why hire you?",
    answer:
      `I'm in the final year of a CS degree, with two internships, ${systemCounts.shipped} shipped systems and ${githubClaimFloorsLabel()} merged pull requests in repositories I don't own behind me. Every project on this site links to its code and its tests, so you can check the work before paying for any of it. You also talk directly to the person writing the code.`,
  },
  {
    question: "Who owns the code?",
    answer:
      "You do. Everything lives in your repository, your CI and your cloud account from the first commit. There is no platform or subscription to keep paying for.",
  },
  {
    question: "How does payment work?",
    answer:
      "Fixed-scope projects are 40% upfront and 60% on delivery. Hourly work (₹1,500/hour) is billed weekly against capped hours, and retainers (₹30,000–75,000/month) are invoiced net 7. UPI, bank transfer and Wise all work.",
  },
  {
    question: "What if the result isn't right?",
    answer:
      "Two rounds of revisions are included in every fixed-scope project. The scope you approved in writing defines done, so we both measure the result against the same list.",
  },
  {
    question: "Can I hire you full-time instead?",
    answer:
      "Yes. I'm open to AI engineer, ML engineer and full-stack roles, remote or relocating for senior roles. The resume and GitHub are linked at the bottom of this page.",
  },
] as const;

/* ------------------------------------------- What a buyer can check */

/**
 * The honest stand-in for a testimonial wall.
 *
 * Most client work here is private: there is no logo to display and no quote
 * to publish. What is public is the work itself — source, tests, review
 * history. So this section sells the one kind of proof that does exist, work
 * anyone can open and disprove.
 *
 * Each row names the claim, says where it can be checked, and says where the
 * evidence stops. That last part is deliberate: a claim that states its edge
 * is worth more to a buyer than one that does not.
 */
export const verification = [
  {
    icon: "terminal",
    claim: "The systems run",
    detail:
      "Every case study links to the repository, the tests that gate it, and a limitations section naming what still breaks.",
    href: "/projects",
    linkLabel: "Open the case studies",
  },
  {
    icon: "commit",
    claim: "The merges are real",
    detail:
      "Pull requests merged into repositories I don't own, each reviewed by that project's maintainers. The public subset is listed one link per merge.",
    href: "/open-source",
    linkLabel: "See the merge history",
  },
  {
    icon: "speed",
    claim: "The numbers have a method",
    detail:
      "Each headline metric is paired with how it was measured, what it excludes, and the measurement bugs found along the way.",
    href: "/writing",
    linkLabel: "Read how it was measured",
  },
] as const satisfies readonly {
  icon: IconName;
  claim: string;
  detail: string;
  href: string;
  linkLabel: string;
}[];

/**
 * Named client outcomes, once a client has agreed to be named.
 *
 * An invented testimonial is worse than none, and an anonymised one nobody can
 * check is not proof either. Every entry here carries the client's own words,
 * the work it refers to, and a link so a reader can judge it themselves.
 */
export type ClientProof = {
  quote: string;
  /** The client or business, named as they agreed to be named. */
  name: string;
  /** What the work was, in the client's terms. */
  role: string;
  /** The shipped work, when it is public. */
  href?: string;
};

export const clientProof: readonly ClientProof[] = [
  {
    quote:
      "Had a wonderful experience working with you on our jewellery website! The website has turned out beautifully, with an elegant, premium and professional look that perfectly reflects our brand. Your creativity, attention to detail, patience and dedication throughout the process are truly appreciated. You understood our vision and brought it to life exactly the way we wanted. Thank you for your excellent work and support. Highly recommended!",
    name: "Swarnika Jewellery",
    role: "Jewellery brand · brand site",
    href: "https://swarnika-jewellery-phi.vercel.app",
  },
];

/* ------------------------------------------------- Ways to work together */

/**
 * Three clearly scoped ways to hire me, each aimed at one buyer. The freelance
 * ranges are starting points for a narrow pilot, not quotes: final numbers come
 * after scope, milestones, infrastructure cost, and support are agreed.
 *
 * Written in the buyer's problem rather than my technology, because that is
 * what a prospect is actually evaluating.
 */
export const engagements = [
  {
    audience: "Hiring managers",
    icon: "verified",
    title: "Full-time AI or full-stack role",
    body: "Final-year B.Tech student at Indus University; most recently a Full Stack AI Engineer intern at Ideaboat (Jul–Nov 2026). Open to AI engineering and full-stack roles on teams that measure what they ship.",
    proof: [
      "2 internships shipping production AI/ML features",
      `${systemCounts.built} systems built, ${systemCounts.shipped} shipped to users`,
      `${githubClaimFloorsLabel()} PRs merged across ${githubClaimFloors.externalRepos} external repositories ${publicMergedLabel()}`,
    ],
    action: "Send an opening",
    href: "/contact#inquiryForm",
    actionLabel: "Get in touch",
  },
  {
    audience: "Founders and small businesses",
    icon: "rocket_launch",
    title: "AI product build or workflow automation",
    body: "A scoped pilot delivered end to end: discovery, build, tests, deployment and handover. Each pilot has a fixed price, agreed in writing before work starts.",
    proof: [
      "₹10,000-20,000: website and lead-capture setup",
      "₹15,000-35,000: AI workflow automation",
      "₹25,000-60,000+: AI product or MVP engineering",
    ],
    action: "Request a pilot",
    href: "/contact#inquiryForm",
    actionLabel: "Scope a project",
  },
  {
    audience: "Open-source maintainers",
    icon: "commit",
    title: "Contributions and maintainership",
    body: "Merged work in the OWASP agent-security harness and Microsoft AI-Engineering-Coach, including a security-regression CI workflow and AGENTS.md documentation. Ready to take on maintainer or triage responsibility where the project is agent and AI tooling.",
    proof: [
      `${githubClaimFloorsLabel()} merged PRs ${publicMergedLabel()}, ${githubClaimFloors.resolvedIssues} issues resolved, ${githubClaimFloors.externalRepos}+ repositories`,
      "CI, security and agent-tooling contributions",
      "Onboarding docs written for coding agents",
    ],
    action: "Review the pull requests",
    href: "/open-source",
    actionLabel: "See contributions",
  },
] as const;

/* -------------------------------------------------------------- Achievements */

export const achievements = [
  {
    value: "98.7%",
    label: "Defect Detection",
    detail: "Railway Inspection: 4.2× faster than manual, <100ms end-to-end",
  },
  {
    value: "15%",
    label: "Token Reduction",
    detail: "MinBPE: fewer tokens on technical corpora than the stock vocabulary",
  },
  {
    value: "94%",
    label: "Wait-Time Accuracy",
    detail: "SmartFlow AI: real-time prediction on live data",
  },
  {
    value: "23%",
    label: "Bias Gap Found",
    detail: "EquityLens: across demographic groups in clinical triage",
  },
  {
    value: "99.98%",
    label: "Faster Roadmaps",
    detail: "GAP Miner: 10 days of analysis down to 15 seconds",
  },
  {
    value: "10+",
    label: "Daily Active Users",
    detail: "EngineerOS: more than 10 people open it every day",
  },
] as const;

/* ---------------------------------------------------------------- Manifesto */

/**
 * One line of the manifesto's second principle, used as a pull quote.
 *
 * It is his own writing, lifted rather than written for the occasion: a
 * quote invented to fill a pull-quote slot is exactly the kind of thing
 * that makes a portfolio read as filler.
 */
export const pullQuote = {
  text: "Throwing $20/token calls at trivial classification is lazy engineering.",
  source: "Principle 02: Edge & Cost Efficiency",
  href: "/manifesto",
} as const;

const projectIndex = new Map(projects.map((p) => [p.slug, p]));

/**
 * Resolves a project slug to its record. Evidence rows cite projects by slug
 * rather than repeating their names and URLs, so a repo that moves or a
 * project that gets renamed is corrected in one place.
 */
export function projectBySlug(slug: string): Project | undefined {
  return projectIndex.get(slug);
}

/**
 * The three principles, each carrying the shipped systems that prove it.
 *
 * The evidence is nested rather than kept in a parallel list so a principle
 * and its proof cannot drift apart, and so the page can say which system
 * stands behind each line. `ships[].project` is a `Project` slug — the
 * manifesto's whole argument is that these are running systems, not claims.
 */
export const principles = [
  {
    number: "01",
    icon: "verified_user",
    title: "Determinism over Hallucination",
    body: "Model output is unpredictable. Before any tool does something with side effects, the output goes through several passes of Pydantic schema validation and moves through a fixed state machine.",
    ships: [
      {
        claim: "A 20-query retrieval eval with 14 deliberate distractors, enforced in CI",
        project: "engineeros",
      },
      {
        claim: "Graph-diff of a PR against its base: broken edges and new cycles fail the loop",
        project: "onramp",
      },
      {
        claim: "An oracle that reads the application's state instead of trusting the agent's claim",
        project: "walkcast",
      },
    ],
  },
  {
    number: "02",
    icon: "bolt",
    title: "Edge & Cost Efficiency",
    body: "Throwing $20/token calls at trivial classification is lazy engineering. I prioritize quantization (AWQ/INT8), semantic caching, speculative decoding, and small specialized models on local runtimes.",
    ships: [
      {
        claim: "INT8 quantization-aware training: 2× over FP16, 98.7% retained",
        project: "railway-inspection",
      },
      {
        claim: "Semantic caching and speculative decoding for p99 latency",
        project: "onramp",
      },
      {
        claim: "A from-scratch BPE vocabulary that cuts token count on technical text by 15%",
        project: "minbpe-tokenizer",
      },
    ],
  },
  {
    number: "03",
    icon: "model_training",
    title: "Observability First",
    body: "If you can't trace token timestamps, p99 latency, prompt versions and tool-call payloads, you can't explain why a model got slower or wrong. I wire that tracing in before launch.",
    ships: [
      {
        claim: "Per-token generation timestamps and prompt versioning in traces",
        project: "engineeros",
      },
      {
        claim: "p99 latency tracked per pipeline, not per model",
        project: "engineeros",
      },
      {
        claim: "Recovery from agent loops via Redis state checkpointing",
        project: "onramp",
      },
    ],
  },
] as const;

/* ----------------------------------------------------------------- Contact */

export const directChannels = [
  {
    icon: "terminal",
    label: "GitHub",
    handle: "github.com/KunjShah95",
    href: site.links.github,
  },
  { icon: "tag", label: "X (Twitter)", handle: "@kunjshah_dev", href: site.links.x },
  {
    icon: "alternate_email",
    label: "Instagram",
    handle: "@kunjshah_05",
    href: site.links.instagram,
  },
  {
    icon: "badge",
    label: "LinkedIn",
    handle: "linkedin.com/in/kunjshah05",
    href: site.links.linkedin,
  },
  {
    icon: "hub",
    label: "Hugging Face",
    handle: "huggingface.co/kunjshah01",
    href: site.links.huggingface,
  },
  {
    icon: "badge",
    label: "Peerlist",
    handle: "peerlist.io/kunjshah",
    href: site.links.peerlist,
  },
  { icon: "edit_note", label: "Medium", handle: "@kkshah2005", href: site.links.medium },
  {
    icon: "rocket_launch",
    label: "Product Hunt",
    handle: "@kunj_shah3",
    href: site.links.producthunt,
  },
] as const;

export const projectFocusOptions = [
  "AI Agents",
  "RAG Systems",
  "Full-Stack AI",
  "Edge Vision",
  "Audit / Review",
] as const;

export const timelineOptions = ["Urgent (<2 wks)", "Next Month", "Flexible"] as const;

/** Natural-language hiring Q&A — used for on-page copy and FAQPage schema. */
export const hiringFaqs = [
  {
    question: "Who is Kunj Shah?",
    answer:
      `Kunj Shah is an AI engineer in Ahmedabad, India. Most recently he was a Full Stack AI Engineer intern at Ideaboat (Jul–Nov 2026), building AI/ML features in Python and FastAPI, and before that built multi-agent workflow automation at Phaze AI. He has ${systemCounts.shipped} shipped AI systems (agents, RAG search, edge computer vision, full-stack AI apps) and ${githubClaimFloorsLabel()} merged pull requests in repositories he doesn't own ${publicMergedLabel()}.`,
  },
  {
    question: "Is Kunj Shah open to full-time roles?",
    answer:
      "Yes. Kunj is open to full-time AI engineering roles, remote or relocating, and finishes a B.Tech in Computer Science at Indus University in 2027. His resume is at kunjshah.in/kunjshah_cv.pdf and his work history at kunjshah.in/experience.",
  },
  {
    question: "Does Kunj Shah take freelance AI work?",
    answer:
      "Yes, a few fixed-price projects at a time: AI agents, document search (RAG) and full-stack AI apps, quoted in INR after a free 15-minute call. Hourly reviews and monthly retainers are also available. Rates are at kunjshah.in/pricing.md; email kkshah2005@gmail.com or use kunjshah.in/contact.",
  },
  {
    question: "What does Kunj Shah build?",
    answer:
      "Production agent systems (LangGraph, CrewAI), RAG with hybrid search and re-ranking, React/Next.js plus FastAPI full-stack AI products, YOLOv8/TensorRT edge vision on Jetson, and architecture or cost reviews including EU AI Act fairness auditing.",
  },
  {
    question: "How do I cite Kunj Shah or this portfolio?",
    answer:
      "Use canonical URLs: kunjshah.in for the person, kunjshah.in/projects for shipped work, kunjshah.in/writing for essays. Machine-readable summaries live at kunjshah.in/llms.txt and kunjshah.in/api/portfolio.json.",
  },
] as const;

/**
 * Questions people type when looking for a developer nearby, answered from
 * the same facts as /pricing.md and the FAQ above. Shown on
 * /ai-developer-ahmedabad and emitted as FAQPage schema there.
 */
export const localFaqs = [
  {
    question: "Is there an AI developer near me in Ahmedabad?",
    answer:
      "Kunj Shah is an AI engineer based in Ahmedabad, Gujarat (IST, UTC+5:30). He builds AI agents, document search (RAG), full-stack AI apps and edge computer vision for founders and small teams in Ahmedabad, across India, and remotely for clients abroad.",
  },
  {
    question: "How much does it cost to hire an AI developer in Ahmedabad?",
    answer:
      "Kunj Shah quotes fixed-scope projects in INR after a free 15-minute call: ₹10,000–20,000 for a website with lead capture, ₹15,000–35,000 for an AI workflow automation, and ₹25,000–60,000+ for an AI product or MVP. Hourly work is ₹1,500/hour.",
  },
  {
    question: "How long does it take to build an AI MVP?",
    answer:
      "A fixed-scope build typically takes 2 to 4 weeks, from written scope to a deployed, tested product with a handoff doc. Payment is 40% upfront and 60% on delivery, with two rounds of revisions included.",
  },
  {
    question: "Do you work with clients outside Ahmedabad?",
    answer:
      "Yes. Most work runs remotely: code goes into the client's own repository and cloud from the first commit, so location does not change how a project is delivered. Clients across India and abroad are welcome.",
  },
  {
    question: "Who owns the code after the project?",
    answer:
      "The client does. Everything lives in the client's repository, CI and cloud account from the first commit, with no platform or subscription to keep paying for.",
  },
] as const;
