import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CopyEmailRow } from "@/components/ui/copy-email";
import { ProofLinks } from "@/components/ui/proof-links";
import {
  ContributionGraph,
  ContributionGraphFallback,
} from "@/components/ui/contribution-graph";
import { Atmosphere } from "@/components/atmosphere/atmosphere";
import { scenes } from "@/components/atmosphere/palettes";
import { Hero } from "@/components/home/hero";
import { ProjectIndex } from "@/components/home/project-index";
import { ProjectPoster, WorkCard } from "@/components/home/work-card";
import { RailLink } from "@/components/ui/page-intro";
import { Button } from "@/components/ui/button";
import { StackExplorer } from "@/components/home/stack-explorer";
import {
  education,
  githubClaimFloors,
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
import { essayDateLabel, essaysByDate } from "@/lib/essays";
import { getContributions } from "@/lib/contributions";
import { JsonLd, profilePageJsonLd } from "@/components/seo/json-ld";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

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

/** Case studies given a picture on the home page, in the order they appear. */
const featured = ["walkcast", "onramp", "engineeros", "estate360", "archmind-ai"] as const;

export default async function HomePage() {
  const [activity, contributions] = await Promise.all([
    getOpenSourceActivity(12),
    getContributions(),
  ]);
  const mergedCount = activity
    ? String(activity.mergedPullRequests)
    : githubClaimFloorsLabel();
  // Beside every headline PR figure: the subset a visitor can open on GitHub.
  const publicCount = activity
    ? activity.publicPullRequests
    : githubClaimFloors.publicMergedPullRequests;

  const [lead, ...rest] = featured.map(
    (slug) => projects.find((p) => p.slug === slug)!,
  );
  const others = projects.filter(
    (p) => !(featured as readonly string[]).includes(p.slug),
  );
  const upstream = mergedContributions.filter((c) => c.caseStudy).slice(0, 2);

  const proof = [
    { value: String(systemCounts.built), label: `systems built, ${systemCounts.shipped} shipped`, href: "/projects" },
    { value: mergedCount, label: `pull requests merged, ${publicCount} public`, href: "/open-source" },
    { value: "2", label: "AI teams worked in", href: "/experience" },
    { value: "4", label: "hackathon finals", href: "/hackathons" },
  ];

  return (
    <main className="flex min-h-dvh flex-col" id="main">
      <JsonLd
        data={profilePageJsonLd({
          path: "",
          name: "Kunj Shah | AI Engineer in Ahmedabad",
          description: `${site.hero} ${site.offer}`,
        })}
      />
      <Hero />

      <div className="shell-container stack-page">
        <ul aria-label="In numbers" className="grid grid-cols-2 gap-x-6 gap-y-10 pt-12 md:pt-16 lg:grid-cols-4">
          {proof.map((item) => (
            <li key={item.href}>
              <Link className="group block rounded-lg outline-offset-4" href={item.href}>
                <span className="block text-[clamp(2.75rem,2rem+2vw,4rem)] leading-none font-medium tracking-[-0.045em] text-text-primary" data-numeric>
                  {item.value}
                </span>
                <span className="mt-3 block max-w-[22ch] text-body-md text-text-secondary underline decoration-transparent underline-offset-4 transition-colors duration-150 group-hover:decoration-current">
                  {item.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {/* ------------------------------------------------------------ work */}
        <section aria-labelledby="work-title" className="scroll-mt-24" id="work">
          <SectionTitle
            aside={<RailLink href="/projects">All {projects.length} projects</RailLink>}
            id="work-title"
          >
            Selected work
          </SectionTitle>
          <div className="grid gap-x-6 gap-y-12 md:gap-y-20 lg:grid-cols-12">
            <div className="lg:col-span-12">
              <WorkCard project={lead} wide />
            </div>
            {rest.map((project, i) => (
              <div className={cn(i === 0 || i === 3 ? "lg:col-span-7" : "lg:col-span-5")} key={project.slug}>
                <WorkCard narrow={i === 1 || i === 2} project={project} />
              </div>
            ))}
          </div>

          <h3 className="mt-16 mb-6 text-[1.5rem] leading-tight font-medium tracking-[-0.025em] text-text-primary md:mt-32">
            Everything else
          </h3>
          <ProjectIndex
            rows={others.map((p) => ({
              slug: p.slug,
              title: p.title,
              summary: p.summary,
              status: p.status,
              poster: <ProjectPoster project={p} />,
            }))}
          />
        </section>

        {/* ------------------------------------------------------ experience */}
        <section aria-labelledby="experience-title" className="grid gap-10 scroll-mt-24 lg:grid-cols-12" id="experience">
          <div className="flex flex-col items-start gap-4 self-start lg:sticky lg:top-28 lg:col-span-4">
            <h2 className={titleClass} id="experience-title">
              Where I&apos;ve worked
            </h2>
            <RailLink href="/experience">Full history</RailLink>
          </div>
          <ol className="flex flex-col gap-12 lg:col-span-8">
            {jobs.map((job) => (
              <Role
                detail={job.skills.join(", ")}
                key={job.company}
                name={job.company === "PHAZE_AI" ? "Phaze AI" : job.company}
                period={job.period}
                role={job.role}
              >
                {job.description}
              </Role>
            ))}
            <Role name={education.institution} period={education.period} role={education.degree}>
              {education.summary}
            </Role>
          </ol>
        </section>

        {/* ----------------------------------------------------- open source */}
        <section aria-labelledby="activity-title" className="scroll-mt-24" id="activity">
          <SectionTitle
            aside={<RailLink href="/open-source">All contributions</RailLink>}
            id="activity-title"
            lead={`${publicCount} are public on GitHub, the rest are in private client repositories. Each one was reviewed by that project's maintainers.`}
          >
            {mergedCount} pull requests merged into code I don&apos;t own
          </SectionTitle>
          <ul className="mb-14 grid gap-10 md:grid-cols-2 md:gap-6">
            {upstream.map((c) => (
              <li key={c.url}>
                <a
                  className="group flex h-full flex-col gap-3 rounded-2xl bg-surface-container p-6 transition-colors duration-150 hover:bg-surface-container-high md:p-8"
                  href={c.url}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span className="font-mono text-[13px] break-words text-text-muted">{c.org}</span>
                  <span className="text-[1.25rem] leading-7 font-medium tracking-[-0.02em] text-text-primary">{c.title}</span>
                  <span className="text-body-md text-text-secondary">{c.caseStudy?.why}</span>
                  {c.caseStudy?.size && (
                    <span className="mt-auto pt-3 text-body-sm text-text-muted" data-numeric>{c.caseStudy.size}</span>
                  )}
                </a>
              </li>
            ))}
          </ul>
          {contributions ? (
            <div>
              <ContributionGraph contributions={contributions} />
              <p className="mt-3 text-body-sm text-text-muted">
                Synced {timeAgo(contributions.fetchedAt)} from GitHub.
              </p>
            </div>
          ) : (
            <ContributionGraphFallback href={site.links.github} total={String(metrics[1].value)} />
          )}
        </section>

        {/* ----------------------------------------------------------- stack */}
        <section aria-labelledby="stack-title" className="grid gap-10 scroll-mt-24 lg:grid-cols-12" id="stack">
          <div className="flex flex-col gap-4 lg:col-span-4">
            <h2 className={titleClass} id="stack-title">What I build with</h2>
            <p className="max-w-[34ch] text-body-lg text-text-secondary">
              Pick a tool to see the projects that use it.
            </p>
          </div>
          <div className="lg:col-span-8">
            <StackExplorer />
          </div>
        </section>

        {/* --------------------------------------------------------- writing */}
        <section aria-labelledby="writing-title" className="scroll-mt-24" id="writing">
          <SectionTitle
            aside={<RailLink href="/writing">All {essaysByDate.length} essays</RailLink>}
            id="writing-title"
          >
            Writing
          </SectionTitle>
          <ul className="grid gap-x-6 gap-y-12 md:grid-cols-3">
            {essaysByDate.slice(0, 3).map((essay) => (
              <li key={essay.slug}>
                <Link className="group flex h-full flex-col gap-4 border-t border-text-primary pt-5" href={`/writing/${essay.slug}`}>
                  <span className="text-[1.375rem] leading-[1.25] font-medium tracking-[-0.02em] text-pretty text-text-primary underline decoration-transparent decoration-1 underline-offset-4 transition-colors duration-150 group-hover:decoration-current">
                    {essay.title}
                  </span>
                  <span className="mt-auto text-body-sm text-text-muted">
                    <time dateTime={essay.date}>{essayDateLabel(essay.date)}</time>, {essay.readMinutes} min read
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* --------------------------------------------------------- contact */}
      <section aria-labelledby="contact-title" className="mt-(--space-section) px-2 scroll-mt-20" id="contact">
        <div className="theme-ink relative isolate overflow-hidden rounded-3xl">
          <Atmosphere {...scenes.close} className="-z-10" flute={38} rise={0.27} seed={9} />
          <div aria-hidden="true" className="dusk-shade absolute inset-0 -z-10" />
          <div className="mx-auto flex min-h-[42rem] w-full max-w-[82rem] flex-col items-start gap-6 px-4 py-14 md:min-h-[50rem] md:px-8 md:py-20 lg:px-10">
            <h2
              className="max-w-[14ch] text-[clamp(2.75rem,1.5rem+4.6vw,5.5rem)] leading-[0.98] font-medium tracking-[-0.04em] text-white"
              id="contact-title"
            >
              Hiring, or have something to build?
            </h2>
            <p className="max-w-[44ch] text-body-lg text-white/90">
              Email is best. Send two or three sentences about the role or the
              project and I reply within one working day.
            </p>
            <div className="mt-2 flex w-full flex-wrap items-center gap-2.5">
              <Button asChild className="max-sm:w-full">
                <Link data-track="Contact CTA Clicked" data-track-from="home-cta" href="/contact">
                  Get in touch
                </Link>
              </Button>
              <CopyEmailRow className="w-full border-transparent bg-surface/75 sm:w-auto" />
            </div>
            <ProofLinks from="home-cta" githubHint={`${mergedCount} merged PRs`} />
          </div>
        </div>
      </section>
    </main>
  );
}

const titleClass =
  "text-[clamp(2.25rem,1.5rem+2.4vw,3.75rem)] leading-[1.02] font-medium tracking-[-0.04em] text-balance text-text-primary";

function SectionTitle({
  id,
  lead,
  aside,
  children,
}: {
  id: string;
  lead?: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="mb-10 grid gap-x-10 gap-y-4 md:mb-14 lg:grid-cols-12 lg:items-end">
      <h2 className={cn(titleClass, "max-w-[18ch] lg:col-span-7")} id={id}>
        {children}
      </h2>
      <div className="flex flex-col items-start gap-3 lg:col-span-5 lg:items-end">
        {lead && <p className="max-w-[46ch] text-body-lg text-text-secondary">{lead}</p>}
        {aside}
      </div>
    </div>
  );
}

function Role({
  name,
  role,
  period,
  detail,
  children,
}: {
  name: string;
  role: string;
  period: string;
  detail?: string;
  children: ReactNode;
}) {
  return (
    <li className="grid gap-x-10 gap-y-2 border-t border-border-hairline pt-6 md:grid-cols-[minmax(0,1fr)_auto]">
      <h3 className="text-[1.5rem] leading-tight font-medium tracking-[-0.025em] text-text-primary">
        {name}
        <span className="block text-body-lg font-normal tracking-normal text-text-secondary">{role}</span>
      </h3>
      <span className="text-body-sm text-text-muted max-md:order-first md:pt-1.5">{period}</span>
      <p className="mt-2 max-w-[62ch] text-body-md text-text-secondary md:col-span-2">{children}</p>
      {detail && <p className="text-body-sm text-text-muted md:col-span-2">{detail}</p>}
    </li>
  );
}
