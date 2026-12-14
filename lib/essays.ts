import archive from "@/content/essays.json";
import localArchive from "@/content/essays-local.json";
import paaArchive from "@/content/essay-paa.json";
import { ORIGIN } from "@/lib/routes";
import { nodesToText, parseArticleHtml, safeUrl } from "@/lib/article-html";

/* ==========================================================================
   The essay archive.

   Two committed sources, merged at module load:

   1. `content/essays.json` - the snapshot of the Medium feed, refreshed with
      `npm run sync:essays`.
   2. `content/essays-local.json` - original essays written for this site,
      never posted anywhere else. They carry `mediumUrl: null`: there is no
      external original, and the page says so instead of linking nowhere.

   Because both are committed, the site never depends on a third party being
   up to serve a page, and the article pages, the markdown twins, the RSS
   feed, portfolio.json and the command palette all read the same records.
   ========================================================================== */

export type Essay = {
  slug: string;
  title: string;
  /** ISO timestamp. */
  date: string;
  /** Optional ISO timestamp when the essay was last materially updated. */
  updated?: string;
  /** Optional 40-60 word direct-answer summary rendered above the article body. */
  quickAnswer?: string;
  /** Site category id, one of the ids in `ESSAY_CATEGORIES`. */
  category: string;
  tags: string[];
  excerpt: string;
  image: string | null;
  readMinutes: number;
  wordCount: number;
  /** The original post, kept as the sameAs target for the article schema.
   *  `null` for essays written for this site; the page and schema then omit
   *  the Medium link and the sameAs entirely. */
  mediumUrl: string | null;
  /** The body as published. Rendered through lib/article-html, never as raw HTML. */
  body: string;
};

export type EssayCategory = {
  id: string;
  label: string;
};

const CATEGORY_LABELS: Record<string, string> = {
  agents: "Agents",
  edge: "Edge & Vision",
  genai: "Generative AI",
  mlops: "MLOps",
  ml: "Machine Learning",
  security: "Fairness & Safety",
};

export const ESSAY_CATEGORIES: readonly EssayCategory[] = [
  { id: "all", label: "All" },
  { id: "agents", label: "Agents" },
  { id: "edge", label: "Edge & Vision" },
  { id: "genai", label: "Generative AI" },
  { id: "mlops", label: "MLOps" },
  { id: "ml", label: "Machine Learning" },
  { id: "security", label: "Fairness & Safety" },
];

type LocalEssay = Omit<Essay, "wordCount" | "readMinutes">;

/** Word count and reading time for site-original essays, computed from the
 *  body through the same allowlist parser the page uses — so the number on
 *  the page always matches what the page renders. */
const localEssays: Essay[] = (localArchive.essays as LocalEssay[]).map((essay) => {
  const words = nodesToText(parseArticleHtml(essay.body)).split(" ").filter(Boolean).length;
  return {
    ...essay,
    wordCount: words,
    readMinutes: Math.max(1, Math.round(words / 230)),
  };
});

// Cover images go through the same URL repair as body images, so og:image,
// JSON-LD and the hero all point at the final CDN URL, not a redirect hop.
/**
 * AEO answer-box fallback. Essays with an authored `quickAnswer` keep it;
 * the rest derive one from their own excerpt plus opening sentences, cut to
 * the same 40-60 word band, so every essay page opens with a quotable
 * direct answer instead of a story (move 5 of the Dec 2026 growth plan).
 */
function deriveQuickAnswer(essay: Essay): string {
  if (essay.quickAnswer) return essay.quickAnswer;
  const bodyText = nodesToText(parseArticleHtml(essay.body));
  const clean = `${essay.excerpt} ${bodyText}`.replace(/\s+/g, " ").trim();
  const sentences = clean.match(/[^.!?]+[.!?]+/g) ?? [clean];
  const count = (s: string) => s.split(" ").filter(Boolean).length;
  let out = "";
  for (const sentence of sentences) {
    const next = out ? `${out} ${sentence.trim()}` : sentence.trim();
    if (count(next) > 60 && count(out) >= 40) break;
    out = next;
    if (count(out) >= 40) break;
  }
  if (count(out) > 60) return `${out.split(" ").filter(Boolean).slice(0, 55).join(" ").replace(/[\s,;:]+$/, "")}.`;
  return out;
}
const essays = [...(archive.essays as Essay[]), ...localEssays].map((essay) => ({
  ...essay,
  image: essay.image ? safeUrl(essay.image) : essay.image,
  quickAnswer: deriveQuickAnswer(essay),
}));

/** Newest first. */
export const essaysByDate: readonly Essay[] = [...essays].sort((a, b) => b.date.localeCompare(a.date));

export function essayBySlug(slug: string): Essay | undefined {
  return essays.find((essay) => essay.slug === slug);
}

/**
 * Hand-written search titles for essays whose headline does not fit the
 * 60-character SERP budget at a natural break. Without these, fitTitle falls
 * back to a word cut with an ellipsis, and Google rewrites a cut title, which
 * Ahrefs reports as "Page and SERP titles do not match". Each one is a whole
 * title that still says what the essay is about. The <h1>, og:title and the
 * article schema keep the full headline.
 */
const SEARCH_TITLES: Record<string, string> = {
  "how-to-hire-an-ai-engineer": "How to Hire an AI Engineer: A Checklist for Founders",
  "model-routing-65-percent-cheaper": "Model Routing: Cut LLM API Spend 65% Without Losing Quality",
  "my-owasp-journey": "My OWASP Journey: 60+ Merged PRs on Shipping Secure Agents",
  "repo-to-pr-9-step-pipeline": "The 9-Step Pipeline That Turns a Repo Into a Reviewed PR",
  "the-boy-who-built-machines-while-looking-for-a-place-to-belong":
    "The Boy Who Built Machines While Looking for Belonging",
  "the-difference-between-completing-tasks-and-solving-problems":
    "Shallow vs Deep Agents: Completing Tasks vs Solving Problems",
  "yolov8-vs-tensorrt": "YOLOv8 vs TensorRT: Trained Model to Sub-100ms on the Edge",
  "i-looked-at-112-ai-tools-so-you-dont-have-to-here-s-what":
    "112 AI Tools Reviewed: What Actually Breaks in Production",
  "the-internet-was-built-for-humans-ai-agents-are-breaking-that":
    "The Web Was Built for Humans. AI Agents Are Breaking It.",
};

/** The title used for <title>: the search title when one is set, else the headline. */
export function essaySearchTitle(essay: Pick<Essay, "slug" | "title">): string {
  return SEARCH_TITLES[essay.slug] ?? essay.title;
}

/** Canonical URL of an essay page on this site. */
export function essayUrl(essay: Pick<Essay, "slug">): string {
  return `${ORIGIN}/writing/${essay.slug}`;
}

export function essayCategoryLabel(id: string): string {
  return CATEGORY_LABELS[id] ?? "Writing";
}

/** "Oct 2026" */
export function essayDateLabel(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
}

/** Full date, for the article header and the schema. */
export function essayDateLong(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/* ---------------------------------------------------- people also ask (AEO) */

export type EssayPaa = { question: string; answer: string };

/**
 * "People also ask" entries for an essay, keyed by slug in
 * content/essay-paa.json. Empty for an essay with no authored entries — the
 * page then renders no section and emits no FAQPage schema, rather than
 * padding the page with generic filler.
 */
export function essayPaa(slug: string): EssayPaa[] {
  const table = paaArchive.paa as Record<string, EssayPaa[]>;
  return table[slug] ?? [];
}
