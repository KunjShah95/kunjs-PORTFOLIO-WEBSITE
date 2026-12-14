import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/shell/page-shell";
import { QuickAnswer } from "@/components/quick-answer";
import { ArticleBody } from "@/components/writing/article-body";
import { EmailCapture } from "@/components/writing/email-capture";
import { Icon } from "@/components/icon";
import { FadeImage } from "@/components/primitives/FadeImage";
import { Reveal } from "@/components/primitives/Reveal";
import { CtaBand, buttonStyles } from "@/components/ui/blocks";
import { Tag } from "@/components/ui/primitives";
import { JsonLd, blogPostingJsonLd, breadcrumbJsonLd, faqPageJsonLd } from "@/components/seo/json-ld";
import { PeopleAlsoAsk } from "@/components/people-also-ask";
import { ORIGIN } from "@/lib/routes";
import { pageMeta } from "@/lib/seo";
import { projects, site } from "@/lib/site-data";
import { projectsForEssay } from "@/lib/related";
import {
  essayBySlug,
  essayCategoryLabel,
  essayDateLabel,
  essayDateLong,
  essayPaa,
  essaysByDate,
  essaySearchTitle,
} from "@/lib/essays";

/* ==========================================================================
   A single essay, served from this site.

   These pages did not exist before. The archive of eleven essays was a list of
   titles with no bodies behind them, and `/writing/:slug` redirected to the
   index, so there was nothing on this domain for a crawler to read, quote, or
   attribute. Now each post is a real page with the full text, an Article
   schema, and a canonical URL, and the original Medium post is kept as the
   sameAs target.
   ========================================================================== */

/** Every essay is known at build time from the committed archive. */
export function generateStaticParams() {
  return essaysByDate.map((essay) => ({ slug: essay.slug }));
}

/**
 * No other slug exists.
 *
 * The archive used to advertise eleven essays that were never published, and
 * this route redirected every `/writing/:slug` back to the index. Now that
 * the real essays have their own pages, a slug that is not in the archive is
 * a URL that has never had content — so it answers 404 rather than a
 * redirect. Redirecting it to the index produced a 200 with an empty body
 * and a meta refresh, which a crawler reads as a page with nothing on it.
 */
export const dynamicParams = false;

export async function generateMetadata(
  props: PageProps<"/writing/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const essay = essayBySlug(slug);
  if (!essay) return {};

  return pageMeta({
    path: `/writing/${essay.slug}`,
    title: essaySearchTitle(essay),
    description: essay.excerpt,
    keywords: [...essay.tags, essayCategoryLabel(essay.category), "AI engineering", "essay"],
    ogTitle: essay.title,
    ogDescription: essay.excerpt,
    type: "article",
    publishedTime: essay.date,
    authors: [{ name: site.name, url: `${ORIGIN}/` }],
    image: {
      url: essay.image ?? `${ORIGIN}/og-image-v4.png`,
      width: 1200,
      height: 630,
      alt: essay.title,
    },
  });
}

const external = { rel: "noopener noreferrer", target: "_blank" } as const;

export default async function EssayPage(props: PageProps<"/writing/[slug]">) {
  const { slug } = await props.params;
  const essay = essayBySlug(slug);

  // Unreachable with `dynamicParams = false`, but the archive lookup is
  // total, so the type still has to be narrowed.
  if (!essay) notFound();

  const path = `/writing/${essay.slug}`;
  const index = essaysByDate.findIndex((entry) => entry.slug === essay.slug);
  const newer = index > 0 ? essaysByDate[index - 1] : null;
  const older = index < essaysByDate.length - 1 ? essaysByDate[index + 1] : null;
  const paa = essayPaa(essay.slug);

  // Same category first, then whatever else is recent — so the "read next"
  // rail always has something in it.
  const related = essaysByDate
    .filter((entry) => entry.slug !== essay.slug)
    .sort((a, b) => {
      const aMatch = a.category === essay.category ? 0 : 1;
      const bMatch = b.category === essay.category ? 0 : 1;
      return aMatch - bMatch;
    })
    .slice(0, 3);

  // The systems this essay is about. Search visitors arrive on an essay and
  // used to leave from it; this hands them the working version of the idea.
  // Essays with no close match (pricing, hiring) show the two lead projects.
  const matched = projectsForEssay(essay);
  const builtProjects = matched.length > 0 ? matched : projects.slice(0, 2);

  return (
    <PageShell>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "" },
          { name: "Writing", path: "/writing" },
          { name: essay.title, path },
        ])}
      />
      {paa.length > 0 && <JsonLd data={faqPageJsonLd(paa)} />}
      <JsonLd
        data={blogPostingJsonLd({
          slug: essay.slug,
          title: essay.title,
          description: essay.excerpt,
          datePublished: essay.date,
          dateModified: essay.updated ?? essay.date,
          image: essay.image,
          wordCount: essay.wordCount,
          keywords: essay.tags,
          section: essayCategoryLabel(essay.category),
          mediumUrl: essay.mediumUrl,
        })}
      />

      <div className="stack-page">
        {/* ---------------------------------------------------------- header */}
        <Reveal
          aria-labelledby="essay-title"
          as="section"
          className="flex flex-col gap-4 md:gap-5 pt-space-xs max-w-3xl"
          y={12}
        >
          <Link
            className="group -my-3 py-3 inline-flex w-fit items-center gap-1.5 font-body-sm text-body-sm text-text-muted hover:text-text-primary transition-colors"
            href="/writing"
          >
            <Icon
              className="rotate-180 transition-transform duration-300 group-hover:-translate-x-0.5"
              name="arrow_forward"
              size={14}
            />
            All essays
          </Link>

          <p className="font-body-sm text-body-sm text-text-muted">
            {essayCategoryLabel(essay.category)}
            <span className="mx-1.5 text-border-dotted">/</span>
            <time dateTime={essay.date}>{essayDateLong(essay.date)}</time>
            {essay.updated && essay.updated !== essay.date && (
              <>
                <span className="mx-1.5 text-border-dotted">/</span>
                <span>
                  Last updated{" "}
                  <time dateTime={essay.updated}>{essayDateLong(essay.updated)}</time>
                </span>
              </>
            )}
            <span className="mx-1.5 text-border-dotted">/</span>
            {essay.readMinutes} min read
          </p>

          <h1
            className="font-headline-xl-mobile text-headline-xl-mobile text-text-primary tracking-tight text-pretty"
            id="essay-title"
          >
            {essay.title}
          </h1>

          <p className="font-body-lg text-body-lg text-text-secondary max-w-[60ch]">
            {essay.excerpt}
          </p>

          {/* The original is one click away when there is one; a site-original
              essay is its own canonical copy and says so instead. */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {essay.mediumUrl && (
              <a
                className={`${buttonStyles.secondary} group`}
                href={essay.mediumUrl}
                {...external}
              >
                Read the original on Medium
                <Icon
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                  name="arrow_outward"
                  size={15}
                />
              </a>
            )}
            {essay.tags.slice(0, 4).map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        </Reveal>

        {/* ----------------------------------------------------------- cover */}
        {essay.image && (
          <Reveal className="w-full" y={12}>
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-surface-container">
              <FadeImage
                alt=""
                className="object-cover"
                fill
                priority
                sizes="(min-width: 1024px) 960px, 100vw"
                src={essay.image}
              />
            </div>
          </Reveal>
        )}

        {/* ----------------------------------------------------- quick answer */}
        {essay.quickAnswer && (
          <div className="mx-auto w-full max-w-[68ch]">
            <QuickAnswer
              source={[
                { label: "/writing", href: "/writing" },
                { label: "/proof-of-work", href: "/proof-of-work" },
              ]}
            >
              {essay.quickAnswer}
            </QuickAnswer>
          </div>
        )}

        {/* ----------------------------------------------------------- body */}
        <Reveal className="mx-auto w-full max-w-[68ch]" y={12}>
          <ArticleBody html={essay.body || ''} />

          <footer className="mt-12 flex flex-col gap-6 border-t border-border-hairline pt-6">
            <p className="font-body-sm text-body-sm text-text-muted">
              {essay.wordCount.toLocaleString("en-US")} words · first published{" "}
              {essayDateLong(essay.date)}
              {essay.updated && essay.updated !== essay.date && (
                <>
                  {" · "}last updated{" "}
                  <time dateTime={essay.updated}>{essayDateLong(essay.updated)}</time>
                </>
              )}
            </p>
            <p className="font-body-sm text-body-sm text-text-secondary">
              I post one build a week to 11.5K engineers on LinkedIn —{" "}
              <a
                className="link-dots font-medium text-text-primary"
                data-track="LinkedIn Follow Clicked"
                data-track-from={`essay-${essay.slug}`}
                href={site.links.linkedin}
                {...external}
              >
                follow on LinkedIn
              </a>{" "}
              or{" "}
              <a
                className="link-dots font-medium text-text-primary"
                data-track="GitHub Follow Clicked"
                data-track-from={`essay-${essay.slug}`}
                href={site.links.github}
                {...external}
              >
                GitHub
              </a>
              .
            </p>
            <p className="font-body-sm text-body-sm text-text-secondary">
              <span className="font-medium text-text-primary">{site.name}</span> is an AI engineer
              in {site.location}, building agents, retrieval systems, and edge vision that hold
              up in production.{" "}
              <Link
                className="link-dots hover:text-text-primary"
                href="/about"
              >
                More about the work
              </Link>
              , or{" "}
              <Link
                className="link-dots hover:text-text-primary"
                href="/contact"
              >
                get in touch
              </Link>
              .
            </p>
          </footer>
        </Reveal>

        {/* ----------------------------------------------------- people also ask */}
        {paa.length > 0 && (
          <PeopleAlsoAsk items={paa} />
        )}

        {/* ------------------------------------------------- built, not just written */}
        <section aria-labelledby="built-title" className="flex flex-col gap-5">
          <div className="flex items-baseline justify-between gap-4 pb-2">
            <h2 className="text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] leading-[1.08] font-medium tracking-[-0.035em] text-text-primary" id="built-title">
              {matched.length > 0 ? "See it running" : "Systems I've shipped"}
            </h2>
            <Link
              className="font-body-sm text-body-sm text-text-muted hover:text-text-primary transition-colors"
              href="/projects"
            >
              All projects
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {builtProjects.map((project) => (
              <Link
                className="group lift flex flex-col gap-2 p-space-md md:p-6 rounded-2xl bg-surface-card border border-border-hairline"
                data-track="Related Project Clicked"
                data-track-from={essay.slug}
                href={`/projects/${project.slug}`}
                key={project.slug}
              >
                <span className="font-label-meta text-label-meta text-text-muted">
                  {project.category} · {project.status}
                </span>
                <span className="font-headline-md text-headline-md text-text-primary">
                  {project.title}
                </span>
                <span className="font-body-sm text-body-sm text-text-secondary">
                  {project.summary}
                </span>
                <span className="mt-1 inline-flex items-center gap-1 font-body-sm text-body-sm font-medium text-text-primary">
                  Read the case study
                  <Icon
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                    name="arrow_forward"
                    size={14}
                  />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* ------------------------------------------------------ read next */}
        {(newer || older) && (
          <section aria-label="More essays" className="flex flex-col gap-5">
            <div className="flex items-baseline justify-between gap-4 pb-2">
              <h2 className="text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] leading-[1.08] font-medium tracking-[-0.035em] text-text-primary">Read next</h2>
              <Link
                className="font-body-sm text-body-sm text-text-muted hover:text-text-primary transition-colors"
                href="/writing"
              >
                All essays
              </Link>
            </div>
            <div className="grid gap-8 md:grid-cols-2 md:gap-10">
              {[
                { essay: newer, label: "Newer" },
                { essay: older, label: "Older" },
              ].map(
                (entry) =>
                  entry.essay && (
                    <Link
                      className="group flex flex-col gap-2 pt-4 border-t border-border-hairline"
                      href={`/writing/${entry.essay.slug}`}
                      key={entry.label}
                    >
                      <span className="font-label-meta text-label-meta text-text-muted">
                        {entry.label} · {essayDateLabel(entry.essay.date)} · {entry.essay.readMinutes} min
                        read
                      </span>
                      <span className="font-headline-md text-headline-md text-text-primary transition-transform duration-300 group-hover:translate-x-1">
                        {entry.essay.title}
                      </span>
                    </Link>
                  ),
              )}
            </div>
          </section>
        )}

        {/* -------------------------------------------------------- related */}
        {related.length > 0 && (
          <section aria-label="Related essays" className="flex flex-col gap-5">
            <div className="flex items-baseline justify-between gap-4 pb-2">
              <h2 className="text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] leading-[1.08] font-medium tracking-[-0.035em] text-text-primary">More on this</h2>
            </div>
            <ul className="flex flex-col">
              {related.map((entry) => (
                <li className="border-b border-border-hairline" key={entry.slug}>
                  <Link
                    className="group flex flex-col gap-1.5 py-5"
                    href={`/writing/${entry.slug}`}
                  >
                    <span className="font-label-meta text-label-meta text-text-muted">
                      {essayCategoryLabel(entry.category)} · {essayDateLabel(entry.date)} ·{" "}
                      {entry.readMinutes} min read
                    </span>
                    <span className="font-headline-md text-headline-md text-text-primary transition-transform duration-300 group-hover:translate-x-1">
                      {entry.title}
                    </span>
                    <span className="font-body-sm text-body-sm text-text-secondary max-w-[60ch]">
                      {entry.excerpt}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <EmailCapture />

        <CtaBand
          body="If one of these problems is the one you are trying to solve, say which and I will answer on that directly."
          title="Working on something like this?"
        >
          <Link className={buttonStyles.primary} href="/contact">
            Get in touch
          </Link>
        </CtaBand>
      </div>
    </PageShell>
  );
}
