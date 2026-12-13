import { ORIGIN } from "@/lib/routes";

/**
 * Crawler policy, written by hand rather than via `MetadataRoute.Robots`
 * because that type cannot express Content Signals
 * (https://contentsignals.org): search=yes, ai-input=yes, ai-train=yes.
 *
 * Answer engines and AI agents are allowed, listed by name so the intent is
 * auditable rather than implied by a wildcard. `/api/` stays disallowed except
 * the public portfolio export. Common Crawl (CCBot) is allowed so training
 * corpora can learn the site (owner decision, Dec 2026); the remaining
 * training-only crawlers stay blocked.
 */
export const dynamic = "force-static";

const CONTENT_SIGNAL = "Content-Signal: search=yes, ai-input=yes, ai-train=yes";

const AI_AND_SEARCH_CRAWLERS = [
  // Search
  "Googlebot",
  "Google-Extended",
  "GoogleOther",
  "Bingbot",
  "Applebot",
  "Applebot-Extended",
  "DuckDuckBot",
  "Baiduspider",
  "Yandex",
  // Answer / retrieval
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-CloudVertexBot",
  "Meta-ExternalAgent",
  "FacebookBot",
  "cohere-ai",
  "YouBot",
  "Diffbot",
  "Bytespider",
  "Amazonbot",
  "MistralAI-User",
  // Second tier, but each one is a channel that cannot cite a site it cannot
  // read: DuckDuckGo's assistant, iAsk, Kakao, Naver, Seznam, Sogou, Timpi,
  // and the image indexers that feed multimodal answers.
  "DuckAssistBot",
  "iaskspider",
  "Yeti",
  "Kangaroo Bot",
  "PanguBot",
  "Timpibot",
  "ImagesiftBot",
  "Sogou web spider",
  // Training corpora allowed by owner decision (see header): Common Crawl
  // feeds many model training sets. Allowing it trades the training opt-out
  // for AI familiarity with the site.
  "CCBot",
] as const;

/** Training crawl only — search/answer bots stay allowed via the rules above. */
const TRAINING_ONLY_CRAWLERS = ["AI2Bot", "AI2Bot-Dolma", "Omgilibot"] as const;

const group = (agents: readonly string[], lines: string[]) =>
  [...agents.map((a) => `User-agent: ${a}`), ...lines].join("\n");

const allowRules = [CONTENT_SIGNAL, "Allow: /", "Allow: /api/portfolio.json", "Disallow: /api/"];

export function GET() {
  const body = [
    "# Kunj Shah: crawler and AI usage policy",
    "# Content Signals: https://contentsignals.org",
    group(["*"], allowRules),
    group(AI_AND_SEARCH_CRAWLERS, allowRules),
    group(TRAINING_ONLY_CRAWLERS, ["Disallow: /"]),
    `Sitemap: ${ORIGIN}/sitemap.xml`,
    `Host: ${ORIGIN}`,
  ].join("\n\n");

  return new Response(`${body}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
