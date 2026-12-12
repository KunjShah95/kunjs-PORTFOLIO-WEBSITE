import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/shell/page-shell";
import { Icon } from "@/components/icon";
import { PageIntro, PageSection } from "@/components/ui/page-intro";
import { SubPageFooter } from "@/components/ui/sub-page-footer";
import { CtaBand, StatStrip, buttonStyles } from "@/components/ui/blocks";
import { EmptyState } from "@/components/ui/empty-state";
import {
  impactMetrics,
  mergedContributions,
  site,
} from "@/lib/site-data";
import {
  getOpenSourceActivity,
  getOpenSourceClaims,
  resolveClaims,
  timeAgo,
  type LivePullRequest,
  type PullRequestKind,
} from "@/lib/github";
import { pageMeta } from "@/lib/seo";
import {
  JsonLd,
  collectionPageJsonLd,
  pageBreadcrumb,
} from "@/components/seo/json-ld";

/** Re-fetch GitHub activity at most once every fifteen minutes. */
export const revalidate = 900;

/**
 * Metadata quotes the same counts the page body shows, so a search snippet or
 * a shared link can never advertise an older number than the page it opens.
 * Falls back to the verified floors when GitHub is unreachable.
 */
export async function generateMetadata(): Promise<Metadata> {
  const claims = resolveClaims(await getOpenSourceClaims());

  return pageMeta({
    path: "/open-source",
    title: "Open Source",
    description: `${claims.mergedPullRequests} merged pull requests, ${claims.resolvedIssues} issues resolved, and ${claims.externalRepos} external codebases, including the OWASP agent-security harness and Microsoft AI-Engineering-Coach.`,
    keywords: ["Kunj Shah GitHub", "open source AI contributions", "OWASP contributor", "merged pull requests AI"],
  });
}

/** Extra profiles beyond the primary GitHub. */
/** Search page rather than /pulls, which bounces logged-out visitors to a login. */
const MERGED_PRS_URL = `https://github.com/search?q=${encodeURIComponent("is:pr is:merged author:KunjShah95")}&type=pullrequests`;

const profiles = [
  { icon: "terminal", label: "GitHub", href: site.links.github },
  { icon: "terminal", label: "GitHub (alt)", href: site.links.githubAlt },
  { icon: "hub", label: "Hugging Face", href: site.links.huggingface },
  { icon: "edit_note", label: "Medium", href: site.links.medium },
] as const;

/** Merged contributions with a long-form write-up, in curated order. */
const caseStudies = mergedContributions.flatMap((c) =>
  c.caseStudy ? [{ ...c, caseStudy: c.caseStudy }] : [],
);

/** The rest, as a compact grid, so no PR is listed twice. */
const otherContributions = mergedContributions.filter((c) => !c.caseStudy);

/** Stat-tile wording for each inferred PR category. */
const KIND_LABELS: Record<PullRequestKind, string> = {
  feat: "Features",
  fix: "Fixes",
  security: "Security",
  refactor: "Refactors",
  perf: "Performance",
  docs: "Docs",
  test: "Tests",
  ci: "CI / Infra",
  chore: "Chores",
  other: "Other",
};

/**
 * Title, repository and category badge for one activity row.
 *
 * Split out because the same body is rendered inside an `<a>` for public
 * merges and inside a plain `<div>` for private ones (where a link would 404).
 */
function PrBody({ pr }: { pr: LivePullRequest }) {
  return (
    <span className="min-w-0 flex flex-col gap-1">
      <span className="font-body-md text-body-md text-text-primary font-medium transition-transform duration-300 group-hover:translate-x-1">
        {pr.title}
      </span>
      <span className="flex items-center gap-2 min-w-0">
        <span className="font-label-meta text-label-meta text-text-muted truncate">
          {pr.owner}/{pr.repo} #{pr.number}
        </span>
        {pr.kind !== "other" ? (
          <span
            className="shrink-0 font-label-meta text-label-meta uppercase tracking-wide text-text-muted bg-surface-subtle rounded px-1.5 py-0.5"
            title={`${pr.kind} change`}
          >
            {pr.kind}
          </span>
        ) : null}
      </span>
    </span>
  );
}

export default async function OpenSourcePage() {
  /** `recent` is already merged-only, newest merge first. */
  const [activity, claims] = await Promise.all([
    getOpenSourceActivity(12),
    getOpenSourceClaims(),
  ]);
  const mergedRecent = activity?.recent ?? [];
  const numbers = resolveClaims(claims);

  // Live numbers when GitHub answers; the verified floors otherwise. The three
  // totals come from `numbers` rather than `activity` so the strip, the
  // metadata and the JSON export all report the same figures.
  const liveMetrics = activity
    ? [
        { value: String(numbers.mergedPullRequests), label: "PRs merged" },
        { value: String(numbers.externalRepos), label: "Repositories" },
        { value: String(numbers.resolvedIssues), label: "Issues resolved" },
        // Top two categories by count, so the mix is legible without a second
        // row of numbers. Built from the fetched pages, not just the twelve
        // shown in the list below.
        ...activity.kindCounts.slice(0, 2).map((entry) => ({
          value: String(entry.count),
          label: KIND_LABELS[entry.kind],
        })),
      ]
    : impactMetrics;

  /** Merges in repositories a visitor cannot open. Counted, never linked.
   *  Derived from the resolved numbers, not the raw live ones, so the note
   *  agrees with the stat strip above it even when the live request could
   *  only see the public subset. */
  const privateMerges = Math.max(
    0,
    numbers.mergedPullRequests - numbers.publicPullRequests,
  );

  /** True when the private rows are actually in the list, so no note is due. */
  const showingPrivate = mergedRecent.some((pr) => pr.visibility === "private");

  return (
    <PageShell>
      <div className="stack-page">
        <JsonLd data={pageBreadcrumb("Open Source", "/open-source")} />
        {/* The merged work as data. Public-only by construction: a private
            pull request URL is a 404 for anyone reading the markup. */}
        <JsonLd
          data={collectionPageJsonLd({
            path: "/open-source",
            name: "Merged open-source contributions",
            description:
              "Pull requests merged into projects the owner does not own, including the OWASP agent-security harness and Microsoft AI-Engineering-Coach.",
            items: [
              ...mergedContributions.map((item) => ({
                name: `${item.org}: ${item.title}`,
                url: item.url,
                type: "CreativeWork",
              })),
              ...mergedRecent
                .filter((pr) => pr.visibility === "public")
                .filter((pr) => !mergedContributions.some((c) => c.url === pr.url))
                .map((pr) => ({
                  name: `${pr.owner}/${pr.repo} #${pr.number}: ${pr.title}`,
                  url: pr.url,
                  type: "CreativeWork",
                })),
            ],
          })}
        />
        <PageIntro
          eyebrow="Open source"
          title="Code other engineers chose to merge."
          lead="Pull requests merged into codebases I don't own, mostly the agent and inference tooling I use every day."
        >
          <Link
            className="inline-flex items-center gap-1.5 h-11 font-body-sm text-body-sm text-text-secondary hover:text-text-primary transition-colors"
            href={site.links.github}
            rel="noopener noreferrer"
            target="_blank"
          >
            <Icon name="terminal" size={14} />
            github.com/KunjShah95
          </Link>
        </PageIntro>

        {/* ------------------------------------------------------ stats strips */}
        <StatStrip items={liveMetrics} tone="plain" />

        {/* ------------------------------------------------------ live activity */}
        {activity && mergedRecent.length > 0 ? (
          <PageSection
            id="latest"
            layout="stacked"
            meta={
              <span className="flex flex-col gap-1 sm:items-end">
                <span className="inline-flex items-center gap-1.5 text-accent-emerald-ink">
                  <span className="relative flex w-1.5 h-1.5 shrink-0">
                    <span className="absolute inset-0 rounded-full bg-accent-emerald animate-ping opacity-60" />
                    <span className="relative w-1.5 h-1.5 rounded-full bg-accent-emerald" />
                  </span>
                  Live from GitHub
                </span>
                <span className="text-text-muted">
                  Synced {timeAgo(activity.fetchedAt)}
                </span>
              </span>
            }
            title="Latest merged"
          >
            <ol className="flex flex-col border-t border-border-hairline">
              {mergedRecent.map((pr) => {
                const isPrivate = pr.visibility === "private";
                return (
                  <li key={pr.url}>
                    {isPrivate ? (
                      <div className="grid grid-cols-[1fr_auto] items-start gap-3 md:gap-4 py-3.5 md:py-4 border-b border-border-hairline">
                        <PrBody pr={pr} />
                        <span className="flex items-center gap-2 shrink-0">
                          <time
                            className="font-label-meta text-label-meta text-text-muted"
                            dateTime={pr.date}
                            title={new Date(pr.date).toUTCString()}
                          >
                            {timeAgo(pr.date)}
                          </time>
                          <span
                            className="inline-flex items-center gap-1 font-label-meta text-label-meta uppercase tracking-wide text-text-muted bg-surface-subtle rounded px-1.5 py-0.5"
                            title="Merged into a private repository — the link would not open for you"
                          >
                            <Icon name="lock" size={11} />
                            private
                          </span>
                        </span>
                      </div>
                    ) : (
                      <a
                        className="group grid grid-cols-[1fr_auto] items-start gap-3 md:gap-4 py-3.5 md:py-4 border-b border-border-hairline"
                        href={pr.url}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        <PrBody pr={pr} />
                        <span className="flex items-center gap-2 shrink-0">
                          <time
                            className="font-label-meta text-label-meta text-text-muted"
                            dateTime={pr.date}
                            title={new Date(pr.date).toUTCString()}
                          >
                            {timeAgo(pr.date)}
                          </time>
                          <Icon
                            className="text-text-muted opacity-0 group-hover:opacity-100 transition-opacity"
                            name="arrow_outward"
                            size={14}
                          />
                        </span>
                      </a>
                    )}
                  </li>
                );
              })}
            </ol>
            <a
              className="group inline-flex items-center gap-1.5 w-fit -my-3 py-3 font-body-sm text-body-sm text-text-muted hover:text-text-primary transition-colors"
              href={MERGED_PRS_URL}
              rel="noopener noreferrer"
              target="_blank"
            >
              All {numbers.mergedPullRequests} merged pull requests on GitHub
              <Icon className="transition-transform group-hover:translate-x-0.5" name="arrow_forward" size={13} />
            </a>
            {privateMerges > 0 && !showingPrivate ? (
              <p className="font-label-meta text-label-meta text-text-muted max-w-[60ch]">
                {privateMerges} of those merges are in private client repositories. They count
                towards the totals above but are not listed, because their links would not open
                for you.
              </p>
            ) : null}
          </PageSection>
        ) : (
          <PageSection title="Latest merged">
            <EmptyState
              action={
                <a
                  className="inline-flex items-center gap-1.5 h-10 px-4 rounded-[3px] border border-border-hairline bg-surface-card font-body-sm text-body-sm font-medium text-text-primary hover:border-text-muted transition-colors"
                  href={MERGED_PRS_URL}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  See merged PRs on GitHub
                </a>
              }
              body="GitHub didn't answer just now, so the live list is hidden. The highlights below are always available."
              icon="commit"
              title="Live activity is unavailable right now."
            />
          </PageSection>
        )}

        {/* -------------------------------------------------------- case studies */}
        {/* A count says nothing about judgement. These say what was broken,
            what changed, and why the change was the right size. */}
        <PageSection meta={`${caseStudies.length} write-ups`} title="Case studies">
          <ol className="flex flex-col">
            {caseStudies.map(({ caseStudy, ...item }) => (
              <li
                className="grid gap-4 md:grid-cols-12 md:gap-x-10 py-8 border-b border-border-hairline first:pt-0"
                key={item.url}
              >
                <div className="md:col-span-4 flex flex-col gap-2">
                  <span className="font-label-meta text-label-meta text-text-muted">
                    {item.org}
                  </span>
                  <h3 className="font-headline-md text-headline-md text-text-primary">
                    {item.label}
                  </h3>
                  <span className="font-body-sm text-body-sm text-text-secondary">
                    {item.title}
                  </span>
                  <span className="font-label-meta text-label-meta text-text-muted" data-numeric>
                    {[
                      caseStudy.merged &&
                        `Merged ${new Date(caseStudy.merged).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" })}`,
                      caseStudy.size,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </span>
                  <a
                    className={`${buttonStyles.link} -my-2 py-3 w-fit`}
                    href={item.url}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Read the pull request
                    <Icon name="arrow_outward" size={14} />
                  </a>
                </div>
                <dl className="md:col-span-8 flex flex-col gap-5">
                  {(
                    [
                      ["The problem", caseStudy.problem],
                      ["The change", caseStudy.change],
                      ["Why it mattered", caseStudy.why],
                    ] as const
                  ).map(([term, body]) => (
                    <div className="flex flex-col gap-1.5" key={term}>
                      <dt className="font-body-sm text-body-sm font-medium text-text-primary">
                        {term}
                      </dt>
                      <dd className="font-body-md text-body-md text-text-secondary max-w-[68ch]">
                        {body}
                      </dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ol>
        </PageSection>

        {/* -------------------------------------------------------- contributions */}
        <PageSection
          meta={`${otherContributions.length} more merged`}
          title={activity ? "More highlights" : "More contributions"}
        >
          <div className="grid gap-2 md:grid-cols-2">
            {otherContributions.map((item) => (
              <a
                className="group lift p-space-sm md:p-4 bg-surface-card rounded-xl border border-border-hairline flex items-start justify-between gap-2"
                href={item.url}
                key={item.url}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="flex items-start gap-3 min-w-0">
                  <span className="min-w-0 flex flex-col gap-1">
                    <span className="flex items-center gap-2 flex-wrap">
                      <span className="font-headline-md text-body-md text-text-primary font-semibold">
                        {item.label}
                      </span>
                    </span>
                    <span className="font-body-sm text-body-sm text-text-secondary leading-snug">
                      {item.title}
                    </span>
                    <span className="flex items-center gap-1.5 min-w-0">
                      <span className="font-label-meta text-label-meta text-text-muted truncate">
                        {item.org}
                      </span>
                      <span
                        className="shrink-0 font-label-meta text-label-meta uppercase tracking-wide text-text-muted bg-surface-subtle rounded px-1.5 py-0.5"
                        title={`${item.tag} change`}
                      >
                        {item.tag}
                      </span>
                    </span>
                  </span>
                </span>
                <span className="text-text-muted shrink-0 mt-1 transition-transform group-hover:translate-x-0.5">
                  <Icon name="arrow_outward" size={16} />
                </span>
              </a>
            ))}
          </div>
        </PageSection>

        {/* ------------------------------------------------------------ profiles */}
        <PageSection layout="stacked" title="Profiles">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2">
            {profiles.map((profile) => (
              <a
                className="group lift bg-surface-card rounded-xl p-3 md:p-4 flex items-center justify-between gap-2 border border-border-hairline"
                href={profile.href}
                key={profile.href}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className="font-headline-md text-headline-md text-[14px] text-text-primary truncate">
                    {profile.label}
                  </span>
                </span>
                <span className="text-text-muted shrink-0 transition-transform group-hover:translate-x-0.5">
                  <Icon name="arrow_outward" size={16} />
                </span>
              </a>
            ))}
          </div>
        </PageSection>

        <CtaBand
          body="I review issues, benchmark patches and write evaluation tests for agent and inference projects. Open an issue and mention @KunjShah95, or email me."
          title="Working on agent security or inference tooling?"
        >
          <a
            className={buttonStyles.primary}
            href={`${site.links.github}/lattice/issues`}
            rel="noopener noreferrer"
            target="_blank"
          >
            <Icon name="commit" size={18} />
            Open an issue
          </a>
          <Link className={buttonStyles.secondary} href="/contact">
            Get in touch
            <Icon name="arrow_forward" size={14} />
          </Link>
        </CtaBand>

        <SubPageFooter current="/open-source" />
      </div>
    </PageShell>
  );
}
