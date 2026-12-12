import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/shell/page-shell";
import { DemoVideo } from "@/components/projects/demo-video";
import { Icon } from "@/components/icon";
import Image from "next/image";
import { CopyEmailRow } from "@/components/ui/copy-email";
import { ProofLinks } from "@/components/ui/proof-links";
import {
  ContributionGraph,
  ContributionGraphFallback,
} from "@/components/ui/contribution-graph";
import { buttonStyles } from "@/components/ui/blocks";
import { ArrowAffordance } from "@/components/ui/primitives";
import {
  education,
  githubClaimFloorsLabel,
  jobs,
  mergedContributions,
  metrics,
  publicMergedLabel,
  systemCounts,
  projects,
  site,
} from "@/lib/site-data";
import { getOpenSourceActivity, timeAgo } from "@/lib/github";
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
    ogTitle: "Kunj Shah | AI engineer building agents and search for production",
    ogDescription:
      "AI engineer in Ahmedabad, open to full-time roles; most recently full-stack AI at Ideaboat. Agents, RAG search and edge computer vision, each shipped with the tests that show where it holds.",
  }),
  // The root `title.template` only applies to child segments, so the home
  // page would otherwise ship a title without the name in it.
  title: { absolute: "Kunj Shah | AI Engineer & Agent Builder in Ahmedabad" },
};

/** The three case studies given room on the home page. */
const featured = ["walkcast", "onramp", "engineeros"] as const;

export default async function HomePage() {
  const [activity, contributions] = await Promise.all([
    getOpenSourceActivity(12),
    getContributions(),
  ]);
  const mergedCount = activity
    ? String(activity.mergedPullRequests)
    : metrics[1].value;
  // Beside every headline PR figure: the subset a visitor can open on GitHub.
  const publicNote = activity
    ? `(${activity.publicPullRequests} public)`
    : publicMergedLabel();

  const [lead, ...rest] = featured.map(
    (slug) => projects.find((p) => p.slug === slug)!,
  );
  const others = projects
    .filter((p) => !(featured as readonly string[]).includes(p.slug))
    .slice(0, 6);
  const [lastJob] = jobs;
  const upstream = mergedContributions.filter((c) => c.caseStudy).slice(0, 2);

  return (
    <PageShell>
      <JsonLd
        data={profilePageJsonLd({
          path: "",
          name: "Kunj Shah | AI Engineer in Ahmedabad",
          description: `${site.hero} ${site.offer}`,
        })}
      />
      <div className="stack-page">
        {/* ------------------------------------------------------------ hero */}
        <section
          aria-labelledby="hero-title"
          className="border-b border-dotted border-border-dotted pb-10 md:pb-12"
          id="about"
        >
          <div className="mx-auto max-w-3xl">
            <div className="mb-6 flex items-center gap-3.5">
              <Image
                alt=""
                className="pointer-events-none h-12 w-12 rounded-xl border border-border-hairline object-cover object-[54%_26%]"
                draggable={false}
                height={48}
                priority
                sizes="48px"
                src="/images/kunj-portrait.jpg"
                width={48}
              />
              <div>
                <h1
                  className="text-[1.75rem] leading-tight font-medium tracking-[-0.035em] text-text-primary"
                  id="hero-title"
                >
                  {site.name}
                </h1>
                <p className="text-body-sm text-text-muted">
                  AI engineer &amp; agent builder
                </p>
              </div>
            </div>

            <div className="flex max-w-[68ch] flex-col gap-4 text-[1.0625rem] leading-[1.65] text-text-secondary md:text-[1.125rem]">
              <p>
                I build production AI agents, document search and full-stack AI apps in Ahmedabad. I test where they hold up and where they break.
              </p>
              <p>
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
        </section>

        {/* ----------------------------------------------------------- proof */}
        <section aria-label="Track record">
          <dl className="grid grid-cols-2 md:grid-cols-4 border-y border-border-hairline">
            {[
              { value: String(systemCounts.built), label: `systems built, ${systemCounts.shipped} shipped`, href: "/projects" },
              { value: mergedCount, label: `PRs merged ${publicNote}`, href: "/open-source" },
              { value: "2", label: "AI teams worked in", href: "/experience" },
              { value: "4", label: "hackathon finals", href: "/hackathons" },
            ].map((item, i) => (
              <Link
                className={cn(
                  "group flex flex-col-reverse gap-1 py-5 pr-4 md:py-6 transition-colors",
                  i % 2 === 1 && "pl-4 border-l border-border-hairline",
                  i < 2 && "border-b md:border-b-0 border-border-hairline",
                  i === 2 && "md:pl-4 md:border-l md:border-border-hairline",
                )}
                href={item.href}
                key={item.label}
              >
                <dt className="font-body-sm text-body-sm text-text-muted group-hover:text-text-primary transition-colors">
                  {item.label}
                </dt>
                <dd
                  className="font-label-meta text-[clamp(1.5rem,1.2rem+1vw,2rem)] leading-none text-text-primary"
                  data-numeric
                >
                  {item.value}
                </dd>
              </Link>
            ))}
          </dl>
        </section>

        {/* ------------------------------------------------------ experience */}
        <Section
          aside={
            <Link className={buttonStyles.link} href="/experience">
              Full history
            </Link>
          }
          id="experience"
          label="Experience"
          n="01"
          title="Experience: where I work, and what I ship there."
        >
          <ol className="border-t border-border-hairline">
            {jobs.map((job) => (
              <li className="grid gap-3 py-6 border-b border-border-hairline md:grid-cols-9 md:gap-x-8" key={job.company}>
                <span className="md:col-span-2 font-label-meta text-[12px] text-text-muted pt-1">
                  {job.period}
                  {job.live && <span className="ml-2 text-accent-emerald-ink">&middot; now</span>}
                </span>
                <div className="md:col-span-7 flex flex-col gap-2">
                  <h3 className="font-body-lg text-body-lg font-medium text-text-primary">
                    {job.company === "PHAZE_AI" ? "Phaze AI" : job.company}
                    <span className="text-text-muted font-normal"> &middot; {job.role}</span>
                  </h3>
                  <p className="font-body-md text-body-md text-text-secondary max-w-[64ch]">{job.description}</p>
                  <p className="font-label-meta text-[12px] text-text-muted">{job.skills.join(" · ")}</p>
                </div>
              </li>
            ))}
            <li className="grid gap-3 py-6 border-b border-border-hairline md:grid-cols-9 md:gap-x-8">
              <span className="md:col-span-2 font-label-meta text-[12px] text-text-muted pt-1">{education.period}</span>
              <div className="md:col-span-7 flex flex-col gap-2">
                <h3 className="font-body-lg text-body-lg font-medium text-text-primary">
                  {education.institution}
                  <span className="text-text-muted font-normal"> &middot; {education.degree}</span>
                </h3>
                <p className="font-body-md text-body-md text-text-secondary">{education.summary}</p>
              </div>
            </li>
          </ol>
        </Section>

        {/* ------------------------------------------------------------ work */}
        <Section
          aside={
            <Link className={buttonStyles.link} href="/projects">
              All {projects.length} projects
            </Link>
          }
          id="work"
          label="Selected work"
          n="02"
          title="Three builds, each shipped with its tests and its limits."
        >
          <ol className="flex flex-col">
            {[lead, ...rest].map((project, i) => (
              <li className="border-t border-border-hairline first:border-t-0 first:pt-0 pt-8 pb-10" key={project.slug}>
                <Link className="group grid gap-6 md:grid-cols-9 md:gap-x-8" href={`/projects/${project.slug}`}>
                  <div className="md:col-span-5 self-start overflow-hidden rounded-[4px] border border-border-hairline">
                    {project.video ? (
                      <DemoVideo controls={false} src={project.video} title={project.title} />
                    ) : (
                      <WalkcastPoster />
                    )}
                  </div>
                  <div className="md:col-span-4 flex flex-col gap-3">
                    <span className="font-label-meta text-[12px] text-text-muted">
                      {String(i + 1).padStart(2, "0")} &middot; {project.category} &middot; {project.status}
                    </span>
                    <h3 className="text-[1.5rem] leading-tight font-medium tracking-[-0.025em] text-text-primary group-hover:underline decoration-1 underline-offset-4">
                      {project.title}
                    </h3>
                    <p className="font-body-md text-body-md text-text-secondary">{project.summary}</p>
                    <dl className="mt-2 flex flex-col border-t border-border-hairline">
                      {project.metrics.slice(0, 3).map((m) => (
                        <div className="flex items-baseline justify-between gap-4 py-2 border-b border-border-hairline" key={m.label}>
                          <dt className="font-body-sm text-body-sm text-text-muted">{m.label}</dt>
                          <dd className="font-label-meta text-[13px] text-text-primary" data-numeric>{m.value}</dd>
                        </div>
                      ))}
                    </dl>
                    <span className="inline-flex items-center gap-1.5 pt-1 font-body-sm text-body-sm font-medium text-text-primary">
                      Read the case study <ArrowAffordance className="text-text-primary" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ol>

          <div>
            <p className="eyebrow text-text-muted pb-3">Also built</p>
            <ul className="border-t border-border-hairline">
              {others.map((project) => (
                <li className="border-b border-border-hairline" key={project.slug}>
                  <Link
                    className="group grid gap-1 py-3.5 md:grid-cols-9 md:gap-x-8 md:items-baseline"
                    href={`/projects/${project.slug}`}
                  >
                    <span className="md:col-span-2 font-body-md text-body-md font-medium text-text-primary group-hover:underline decoration-1 underline-offset-4">
                      {project.title}
                    </span>
                    <span className="md:col-span-5 font-body-sm text-body-sm text-text-secondary">{project.summary}</span>
                    <span className="md:col-span-2 md:text-right font-label-meta text-[12px] text-text-muted">{project.status}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        {/* ------------------------------------------------------ open source */}
        <Section
          aside={
            <Link className={buttonStyles.link} href="/open-source">
              All contributions
            </Link>
          }
          id="activity"
          label="Open source"
          n="03"
          title={`${mergedCount} pull requests merged into code I don't own.`}
        >
          <p className="-mt-4 font-body-lg text-body-lg text-text-secondary max-w-[60ch]">
            {publicNote.replace(/[()]/g, "").replace(/^./, (c) => c.toUpperCase())} on
            GitHub, the rest in private client repositories. Each one was
            reviewed by that project&apos;s maintainers.
          </p>
          <ul className="border-t border-border-hairline">
            {upstream.map((c) => (
              <li className="border-b border-border-hairline" key={c.url}>
                <a
                  className="group grid gap-2 py-5 md:grid-cols-9 md:gap-x-8"
                  href={c.url}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span className="md:col-span-3 font-label-meta text-[12px] text-text-muted break-words pt-1">{c.org}</span>
                  <span className="md:col-span-6 flex flex-col gap-1.5">
                    <span className="font-body-md text-body-md font-medium text-text-primary group-hover:underline decoration-1 underline-offset-4">
                      {c.title}
                    </span>
                    <span className="font-body-sm text-body-sm text-text-secondary">{c.caseStudy?.why}</span>
                    {c.caseStudy?.size && (
                      <span className="font-label-meta text-[12px] text-text-muted" data-numeric>{c.caseStudy.size}</span>
                    )}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          {contributions ? (
            <div>
              <ContributionGraph contributions={contributions} />
              <p className="mt-3 font-label-meta text-[11px] text-text-muted">
                Synced {timeAgo(contributions.fetchedAt)} from GitHub.
              </p>
            </div>
          ) : (
            <ContributionGraphFallback href={site.links.github} total={String(metrics[1].value)} />
          )}
        </Section>

        {/* ---------------------------------------------------------- contact */}
        <Section id="contact" label="Contact" n="08" title="Hiring, or have something to build?">
          <p className="-mt-4 font-body-lg text-body-lg text-text-secondary max-w-[56ch]">
            Email is best. Send two or three sentences about the role or the
            project and I reply within one working day.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              className={`${buttonStyles.primary} group`}
              data-track="Contact CTA Clicked"
              data-track-from="home-cta"
              href="/contact"
            >
              Get in touch
              <Icon
                className="transition-transform duration-300 group-hover:translate-x-0.5"
                name="arrow_forward"
                size={15}
              />
            </Link>
            <CopyEmailRow className="w-full sm:w-auto" />
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-body-sm text-body-sm text-text-muted">
            Also on
            <ProofLinks from="home-cta" githubHint={`${mergedCount} merged PRs`} />
          </div>
        </Section>
      </div>
    </PageShell>
  );
}

/**
 * A numbered, ruled section: the number and label sit in a narrow left
 * column, the heading and content in the wide right one. Reads like a
 * document's sections rather than a stack of marketing blocks.
 */
function Section({
  n,
  label,
  id,
  title,
  aside,
  children,
}: {
  n: string;
  label: string;
  id: string;
  title: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-labelledby={`${id}-title`}
      className="grid gap-6 border-t border-text-primary pt-5 lg:grid-cols-12 lg:gap-x-10 scroll-mt-24"
      id={id}
    >
      <div className="lg:col-span-3 flex items-baseline justify-between gap-4 lg:flex-col lg:justify-start lg:gap-3">
        <span className="font-label-meta text-[12px] text-text-muted">
          {n} &nbsp;{label}
        </span>
        {aside}
      </div>
      <div className="lg:col-span-9 flex flex-col gap-10">
        <h2
          className="text-[clamp(1.5rem,1.15rem+1.4vw,2.25rem)] leading-[1.12] font-medium tracking-[-0.03em] text-text-primary text-balance max-w-[26ch]"
          id={`${id}-title`}
        >
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

/** Walkcast has no demo recording; its row gets a typeset stand-in. */
function WalkcastPoster() {
  return (
    <div className="relative grid aspect-[16/10] place-items-center overflow-hidden bg-surface-container">
      <div className="relative flex flex-col items-center gap-2 text-center px-6">
        <span className="font-label-meta text-[12px] text-text-muted">walkcast lab &middot; replay gate</span>
        <span className="font-label-meta text-[clamp(2.25rem,1.8rem+2.4vw,3.75rem)] leading-none text-text-primary" data-numeric>
          5/5
        </span>
        <span className="font-body-sm text-body-sm text-text-secondary max-w-[30ch]">
          injected faults reproduced, and the fixed agent passed every replay
        </span>
      </div>
    </div>
  );
}
