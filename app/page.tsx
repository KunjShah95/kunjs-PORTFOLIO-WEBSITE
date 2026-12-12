import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/shell/page-shell";
import { DemoVideo } from "@/components/projects/demo-video";
import { Icon } from "@/components/icon";
import { AgentTrace } from "@/components/home/agent-trace";
import { CopyEmailRow } from "@/components/ui/copy-email";
import { ProofLinks } from "@/components/ui/proof-links";
import {
  ContributionGraph,
  ContributionGraphFallback,
} from "@/components/ui/contribution-graph";
import { buttonStyles } from "@/components/ui/blocks";
import { SectionHead } from "@/components/ui/section-head";
import { ArrowAffordance } from "@/components/ui/primitives";
import {
  engagements,
  githubClaimFloorsLabel,
  jobs,
  mergedContributions,
  metrics,
  publicMergedLabel,
  systemCounts,
  projects,
  site,
} from "@/lib/site-data";
import { hasPhone, whatsappHref } from "@/lib/contact-links";
import { essayDateLabel, essaysByDate } from "@/lib/essays";
import { getOpenSourceClaims, resolveClaims, timeAgo } from "@/lib/github";
import { getContributions } from "@/lib/contributions";
import { JsonLd, profilePageJsonLd } from "@/components/seo/json-ld";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/cn";

/** Live GitHub activity is re-fetched at most every fifteen minutes. */
export const revalidate = 900;

export const metadata: Metadata = {
  ...pageMeta({
    path: "",
    title: "AI Engineer & Agent Builder in Ahmedabad",
    description:
      `Kunj Shah, AI engineer in Ahmedabad, India. Production AI agents, RAG pipelines and edge computer vision. ${systemCounts.shipped} shipped systems, ${githubClaimFloorsLabel()} merged PRs ${publicMergedLabel()}.`,
    keywords: [
      "AI engineer Ahmedabad",
      "AI engineer India",
      "agent developer",
      "RAG developer India",
      "edge computer vision engineer",
      "freelance AI engineer Ahmedabad",
      "generative AI consultant India",
      "machine learning engineer Gujarat",
    ],
    ogTitle: "Kunj Shah | I build the AI feature, then prove it works",
    // The share card speaks to the same audience as the hero: a hiring
    // manager first, a fixed-scope buyer second. Pitching freelance work
    // here while the hero asks for full-time roles meant the preview a
    // recruiter forwarded was the one pitch that was not for them.
    ogDescription: `AI engineer in Ahmedabad. Production agents, RAG and full-stack AI apps — ${systemCounts.shipped} shipped systems, ${githubClaimFloorsLabel()} merged PRs ${publicMergedLabel()}. Open to full-time roles and fixed-scope builds.`,
  }),
  // The root `title.template` only applies to child segments, so the home
  // page would otherwise ship a title without the name in it.
  title: { absolute: "Kunj Shah | AI Engineer & Agent Builder in Ahmedabad" },
};

/** The three case studies given room on the home page. */
const featured = ["walkcast", "onramp", "engineeros"] as const;

export default async function HomePage() {
  const [claims, contributions] = await Promise.all([
    getOpenSourceClaims(),
    getContributions(),
  ]);
  // Resolved through the same floors every other surface uses. Reading the
  // raw live total here was the bug a reviewer caught: an unauthenticated
  // request sees only the public subset, so the hero said 74 while the FAQ,
  // the Experience entry and the meta description all said 138+.
  const numbers = resolveClaims(claims);
  const mergedCount = `${numbers.mergedPullRequests}+`;
  // Beside every headline PR figure: the subset a visitor can open on GitHub.
  const publicNote = `(${numbers.publicPullRequests} public)`;

  const [lead, ...rest] = featured.map(
    (slug) => projects.find((p) => p.slug === slug)!,
  );
  const upstream = mergedContributions.filter((c) => c.caseStudy).slice(0, 2);

  return (
    <PageShell>
      <JsonLd
        data={profilePageJsonLd({
          path: "",
          name: "Kunj Shah | AI Engineer & Agent Builder",
          description: `${site.hero} ${site.offer}`,
        })}
      />
      <div className="stack-page">
        {/* --------------------------------------------------------- intro */}
        <section
          aria-labelledby="hero-title"
          className="full-bleed bg-surface text-text-primary -mt-24 md:-mt-32 lg:-mt-36"
          id="about"
        >
          <div className="shell-container pt-28 pb-12 md:pt-32 md:pb-14">
            <div className="mx-auto max-w-3xl border-b border-dotted border-border-dotted pb-10 md:pb-12">
              <div className="mb-6 flex items-center gap-3.5">
                <Image
                  alt=""
                  className="pointer-events-none h-12 w-12 rounded-xl border border-border-hairline object-cover object-[54%_26%]"
                  draggable={false}
                  height={48}
                  priority
                  sizes="48px"
                  src="/profile.png"
                  width={48}
                />
                <div>
                  <h1
                    className="text-[1.75rem] leading-tight font-medium tracking-[-0.035em] text-text-primary"
                    id="hero-title"
                  >
                    {site.name}
                  </h1>
                  <p className="hero-copy text-body-sm text-text-muted">
                    AI engineer &amp; agent builder
                  </p>
                </div>
              </div>

              <div className="flex max-w-[68ch] flex-col gap-4 text-[1.0625rem] leading-[1.65] text-text-secondary md:text-[1.125rem]">
                <p className="hero-copy">
                  I build production AI agents, document search and full-stack AI apps in Ahmedabad. I test where they hold up and where they break.
                </p>
                <p className="hero-copy">
                  Open to full-time AI roles and focused product builds.{" "}
                  <Link
                    className="link-dots text-text-primary"
                    data-track="Hero Work Clicked"
                    data-track-from="hero"
                    href="#work"
                  >
                    See my work
                  </Link>
                  {", "}
                  <a
                    className="link-dots text-text-primary"
                    data-track="Resume Clicked"
                    data-track-from="hero"
                    href="/kunjshah_cv.pdf"
                    rel="noopener"
                    target="_blank"
                  >
                    view my resume
                  </a>
                  {", or "}
                  <Link
                    className="link-dots text-text-primary"
                    data-track="Contact CTA Clicked"
                    data-track-from="hero"
                    href="/contact#inquiryForm"
                  >
                    get in touch
                  </Link>
                  {". For client work, "}
                  <Link
                    className="link-dots text-text-primary"
                    data-track="Freelance Path Clicked"
                    data-track-from="hero"
                    href="/freelance"
                  >
                    see freelance builds
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ----------------------------------------------------------- proof */}
        <section aria-label="Track record">
          <dl className="grid grid-cols-2 md:grid-cols-4 border-y border-border-hairline">
            {[
              { value: String(systemCounts.built), label: `systems built, ${systemCounts.shipped} shipped`, href: "/projects" },
              { value: mergedCount, label: `PRs merged ${publicNote}`, href: "/open-source" },
              { value: "2", label: "AI/ML internships", href: "/experience" },
              { value: "4", label: "hackathon finals", href: "/hackathons" },
            ].map((item, i) => (
              <Link
                className={cn(
                  "group flex flex-col-reverse gap-1 px-4 py-6 md:px-6 md:py-8 hover:bg-surface-card transition-colors",
                  i % 2 === 0 && "border-r border-border-hairline",
                  i < 2 && "border-b md:border-b-0 border-border-hairline",
                  i === 1 && "md:border-r",
                )}
                href={item.href}
                key={item.label}
              >
                <dt className="font-body-sm text-body-sm text-text-muted">
                  {item.label}
                  <span
                    aria-hidden="true"
                    className="ml-1 inline-block opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0"
                  >
                    &rarr;
                  </span>
                </dt>
                <dd
                  className="text-[clamp(2rem,1.5rem+2vw,3rem)] leading-none font-semibold tracking-[-0.04em] text-text-primary"
                  data-numeric
                >
                  {item.value}
                </dd>
              </Link>
            ))}
          </dl>
          <p className="mt-4 font-body-sm text-body-sm text-text-muted">
            Code merged upstream at{" "}
            <span className="text-text-primary font-medium">OWASP</span> and{" "}
            <span className="text-text-primary font-medium">Microsoft</span>.
            Every number on this page links to the work behind it.
          </p>
        </section>

        {/* ------------------------------------------------------------ paths */}
        {/* Three audiences land here, and each needs a different next step: a
            hiring manager wants the resume and the evidence, a founder wants a
            scoped pilot, a maintainer wants the pull requests. */}
        <section aria-labelledby="paths-title" className="flex flex-col gap-10 scroll-mt-24" id="paths">
          <SectionHead eyebrow="Pick your path" id="paths-title" title="Hiring, building, or reviewing?">
            Three reasons people end up here. Each has its own next step.
          </SectionHead>
          <ul className="border-t border-border-hairline">
            {engagements.map((path, index) => {
              const hiring = path.audience === "Hiring managers";
              return (
                <li
                  className="grid gap-5 border-b border-border-hairline py-7 md:grid-cols-12 md:items-center md:gap-6 md:py-8"
                  key={path.audience}
                >
                  <span aria-hidden="true" className="eyebrow text-signal-ink md:col-span-1">
                    0{index + 1}
                  </span>
                  <div className="flex flex-col gap-2 md:col-span-4">
                    <span className="eyebrow text-text-muted">{path.audience}</span>
                    <h3 className="text-[1.375rem] leading-tight font-semibold tracking-[-0.025em] text-text-primary">{path.title}</h3>
                  </div>
                  <div className="flex flex-col gap-3 md:col-span-4">
                    <p className="font-body-md text-body-md text-text-secondary">{path.body}</p>
                    <p className="font-body-sm text-body-sm text-text-muted">{path.proof.join(" · ")}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 md:col-span-3 md:justify-end">
                    {hiring && (
                      <a
                        className={buttonStyles.secondary}
                        data-track="Resume Clicked"
                        data-track-from="paths-hiring"
                        href="/kunjshah_cv.pdf"
                        rel="noopener"
                        target="_blank"
                      >
                        <Icon name="download" size={15} />
                        Resume
                      </a>
                    )}
                    <Link
                      className={`${hiring ? buttonStyles.link : buttonStyles.primary} group`}
                      data-track={hiring ? "Contact CTA Clicked" : path.href === "/open-source" ? "Open Source Path Clicked" : "Contact CTA Clicked"}
                      data-track-from={`paths-${path.icon}`}
                      href={path.href}
                    >
                      {path.actionLabel}
                      <ArrowAffordance className="text-current" />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* ------------------------------------------------------------ work */}
        <section aria-labelledby="work-title" className="flex flex-col gap-10 scroll-mt-24" id="work">
          <SectionHead
            aside={
              <Link className={buttonStyles.link} href="/projects">
                All {projects.length} projects
              </Link>
            }
            eyebrow="Selected work"
            id="work-title"
            title={
              <>
                Shipped, measured, and{" "}
                <span className="display-accent">public.</span>
              </>
            }
          >
            Each case study states what was built, how it was tested and what
            it still gets wrong.
          </SectionHead>

          <Link
            className="group lift grid gap-8 rounded-3xl border border-border-hairline bg-surface-card p-4 md:p-6 lg:grid-cols-12 lg:items-center"
            href={`/projects/${lead.slug}`}
          >
            <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-border-hairline bg-surface-container">
              {lead.video ? (
                <DemoVideo controls={false} src={lead.video} title={lead.title} />
              ) : (
                /* Walkcast has no screen recording, so its card carries the
                   thing the recording would show: a failed run replaying
                   against the app's own records, the false success caught
                   at step 4. Bare, because this whole card is a link. */
                <div className="relative bg-surface-container p-3 sm:p-5">
                  <div aria-hidden="true" className="bg-grid absolute inset-0" />
                  <AgentTrace bare className="relative mx-auto max-w-[560px]" />
                </div>
              )}
            </div>
            <div className="lg:col-span-5 flex flex-col gap-5 px-2 pb-2 lg:px-4">
              <span className="eyebrow text-text-muted">
                {lead.category} &middot; {lead.status}
              </span>
              <h3 className="text-[2rem] leading-[1.05] font-semibold tracking-[-0.035em] text-text-primary">
                {lead.title}
              </h3>
              <p className="font-body-md text-body-md text-text-secondary">
                {lead.summary}
              </p>
              <dl className="grid grid-cols-3 gap-4 border-t border-border-hairline pt-5">
                {lead.metrics.map((m) => (
                  <div className="flex flex-col-reverse justify-end gap-1 min-w-0" key={m.label}>
                    <dt className="font-body-sm text-[12px] leading-4 text-text-muted">{m.label}</dt>
                    <dd className="text-[1.75rem] leading-none font-semibold tracking-[-0.03em] text-text-primary" data-numeric>
                      {m.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <span className="inline-flex items-center gap-1.5 font-body-sm text-body-sm font-medium text-text-primary">
                Read the case study
                <ArrowAffordance className="text-text-primary" />
              </span>
            </div>
          </Link>

          <div className="grid gap-3 md:grid-cols-2">
            {rest.map((project) => (
              <Link
                className="group lift flex flex-col gap-5 rounded-3xl border border-border-hairline bg-surface-card p-4 md:p-5"
                href={`/projects/${project.slug}`}
                key={project.slug}
              >
                {project.video && (
                  <div className="overflow-hidden rounded-2xl border border-border-hairline">
                    <DemoVideo controls={false} src={project.video} title={project.title} />
                  </div>
                )}
                <div className="flex flex-col gap-2 px-1 pb-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-[1.375rem] leading-tight font-semibold tracking-[-0.025em] text-text-primary">
                      {project.title}
                    </h3>
                    <span className="eyebrow text-text-muted shrink-0" data-numeric>
                      {project.metrics[0].value} {project.metrics[0].label}
                    </span>
                  </div>
                  <p className="font-body-md text-body-md text-text-secondary text-pretty">
                    {project.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ---------------------------------------------------------- experience */}
        {/* The recruiter's second stop, in three rows. The full timeline,
            with highlights and stack per role, lives on /experience. */}
        <section aria-labelledby="experience-title" className="flex flex-col gap-10 scroll-mt-24" id="experience">
          <SectionHead
            aside={
              <Link className={buttonStyles.link} href="/experience">
                Full experience
              </Link>
            }
            eyebrow="Experience"
            id="experience-title"
            title={
              <>
                Two internships,{" "}
                <span className="display-accent">production code.</span>
              </>
            }
          >
            Production AI/ML features at Ideaboat and PHAZE_AI, plus merged
            open-source work reviewed by other projects&apos; maintainers.
          </SectionHead>
          <ul className="border-t border-border-hairline">
            {jobs.map((job) => (
              <li className="border-b border-border-hairline" key={job.company}>
                <Link
                  className="group grid gap-1 py-5 md:grid-cols-12 md:items-baseline md:gap-6"
                  href="/experience"
                >
                  <span className="md:col-span-4">
                    <span className="flex items-center gap-2 font-body-lg text-body-lg font-medium text-text-primary">
                      {job.live && (
                        <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                      )}
                      {job.company}
                    </span>
                    <span className="block font-body-sm text-body-sm text-text-secondary">{job.role}</span>
                  </span>
                  <span className="eyebrow text-text-muted md:col-span-3">{job.period}</span>
                  <span className="font-body-sm text-body-sm text-text-secondary text-pretty md:col-span-4">
                    {job.description}
                  </span>
                  <span className="hidden md:flex md:col-span-1 justify-end">
                    <ArrowAffordance />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* ------------------------------------------------------ open source */}
        <section aria-labelledby="oss-title" className="flex flex-col gap-10 scroll-mt-24" id="activity">
          <SectionHead
            aside={
              <Link className={buttonStyles.link} href="/open-source">
                All contributions
              </Link>
            }
            eyebrow="Open source"
            id="oss-title"
            title={
              <>
                Code other engineers{" "}
                <span className="display-accent">chose to merge.</span>
              </>
            }
          >
            {mergedCount} pull requests merged into projects I don&apos;t own{" "}
            {publicNote}, each one reviewed by that project&apos;s maintainers.
          </SectionHead>

          <div className="grid gap-3 md:grid-cols-2">
            {upstream.map((c) => (
              <a
                className="group lift flex flex-col gap-3 rounded-2xl border border-border-hairline bg-surface-card p-6"
                href={c.url}
                key={c.url}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="eyebrow text-text-muted">{c.org}</span>
                  <ArrowAffordance icon="arrow_outward" />
                </span>
                <p className="font-body-md text-body-md text-text-primary font-medium">
                  {c.title}
                </p>
                <p className="font-body-sm text-body-sm text-text-secondary">
                  {c.caseStudy?.why}
                </p>
                {c.caseStudy?.size && (
                  <span className="mt-auto eyebrow text-text-muted" data-numeric>
                    {c.caseStudy.size}
                  </span>
                )}
              </a>
            ))}
          </div>

          <div className="rounded-2xl border border-border-hairline bg-surface-card p-5 md:p-7">
            {contributions ? (
              <>
                <ContributionGraph contributions={contributions} />
                <p className="mt-4 border-t border-border-hairline pt-3 font-label-meta text-[11px] text-text-muted">
                  Synced {timeAgo(contributions.fetchedAt)} from GitHub. Updated every 15
                  minutes.
                </p>
              </>
            ) : (
              <ContributionGraphFallback
                href={site.links.github}
                total={String(metrics[1].value)}
              />
            )}
          </div>
        </section>

        {/* ---------------------------------------------------------- writing */}
        <section aria-labelledby="writing-title" className="flex flex-col gap-6 scroll-mt-24" id="writing">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="eyebrow text-text-muted" id="writing-title">
              Recent writing
            </h2>
            <Link className={buttonStyles.link} href="/writing">
              All essays
            </Link>
          </div>
          <ul className="border-t border-border-hairline">
            {essaysByDate.slice(0, 3).map((post) => (
              <li className="border-b border-border-hairline" key={post.slug}>
                <Link
                  className="group grid gap-1 py-5 md:grid-cols-12 md:items-baseline md:gap-6"
                  href={`/writing/${post.slug}`}
                >
                  <time
                    className="eyebrow text-text-muted md:col-span-2"
                    dateTime={post.date}
                  >
                    {essayDateLabel(post.date)}
                  </time>
                  <span className="md:col-span-9 font-body-lg text-body-lg font-medium text-text-primary transition-transform duration-300 group-hover:translate-x-1">
                    {post.title}
                  </span>
                  <span className="hidden md:flex md:col-span-1 justify-end">
                    <ArrowAffordance />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* ------------------------------------------------------------ CTA */}
        <section
          aria-labelledby="contact-title"
          className="full-bleed border-t border-border-hairline bg-surface -mb-28 md:-mb-20"
        >
          <div className="shell-container grid gap-10 py-20 md:grid-cols-12 md:items-end md:py-28">
            <div className="flex flex-col items-start gap-5 md:col-span-7">
              <span className="eyebrow text-text-muted">Have a problem worth solving?</span>
              <h2
                className="max-w-[12ch] text-[clamp(2.5rem,1.4rem+4.4vw,4.75rem)] leading-[0.98] font-semibold tracking-[-0.05em] text-text-primary text-balance"
                id="contact-title"
              >
                Let&apos;s make AI useful.
              </h2>
              <p className="max-w-[48ch] font-body-lg text-body-lg text-text-secondary">
                I&apos;m open to full-time roles and focused product builds. Send a little context and I&apos;ll reply within one working day.
              </p>
            </div>
            <div className="flex flex-col items-start gap-4 md:col-span-5 md:items-end">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  className={`${buttonStyles.primary} h-12 px-6 group`}
                  data-track="Resume Clicked"
                  data-track-from="home-cta"
                  href="/kunjshah_cv.pdf"
                  rel="noopener"
                  target="_blank"
                >
                  <Icon name="download" size={16} />
                  View resume
                </a>
                <Link
                  className={`${buttonStyles.secondary} h-12 px-6 group`}
                  data-track="Freelance Path Clicked"
                  data-track-from="home-cta"
                  href="/freelance"
                >
                  Freelance builds
                  <Icon
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                    name="arrow_forward"
                    size={16}
                  />
                </Link>
                {hasPhone && whatsappHref && (
                  <a
                    className={`${buttonStyles.secondary} h-12 px-6`}
                    data-track="WhatsApp Clicked"
                    data-track-from="home-cta"
                    href={whatsappHref}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    WhatsApp
                  </a>
                )}
                <CopyEmailRow className="w-full sm:w-auto" />
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-body-sm text-body-sm text-text-muted">
                Prefer to check the code first?
                <ProofLinks from="home-cta" githubHint={`${mergedCount} merged PRs`} />
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
