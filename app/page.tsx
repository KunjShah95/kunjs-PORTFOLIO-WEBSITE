import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/shell/page-shell";
import { DemoVideo } from "@/components/projects/demo-video";
import { Icon } from "@/components/icon";
import { HeroBadge } from "@/components/home/hero-badge";
import { LocalClock } from "@/components/ui/local-clock";
import { CopyEmailRow } from "@/components/ui/copy-email";
import { ProofLinks } from "@/components/ui/proof-links";
import {
  ContributionGraph,
  ContributionGraphFallback,
} from "@/components/ui/contribution-graph";
import { buttonStyles } from "@/components/ui/blocks";
import { ArrowAffordance } from "@/components/ui/primitives";
import {
  clientFaqs,
  clientProof,
  education,
  githubClaimFloorsLabel,
  jobs,
  mergedContributions,
  metrics,
  publicMergedLabel,
  systemCounts,
  pilotSteps,
  pricingIncludes,
  pricingTiers,
  projects,
  services,
  site,
} from "@/lib/site-data";
import {
  bookingEnabled,
  bookingHref,
  bookingLabel,
} from "@/lib/booking";
import { hasPhone, whatsappHref } from "@/lib/contact-links";
import { essayDateLabel, essaysByDate } from "@/lib/essays";
import { servicePages } from "@/lib/service-pages";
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
    ogTitle: "Kunj Shah | AI systems that keep working after the demo",
    ogDescription:
      "Agents, document search and full-stack AI apps for founders and small teams, shipped in two to four weeks with the tests that prove they work.",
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
  const [currentJob, previousJob] = jobs;
  const upstream = mergedContributions.filter((c) => c.caseStudy).slice(0, 2);

  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: clientFaqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
      <JsonLd
        data={profilePageJsonLd({
          path: "",
          name: "Kunj Shah | AI Engineer & Agent Builder",
          description: `${site.hero} ${site.offer}`,
        })}
      />
      <div className="stack-page">
        {/* ------------------------------------------------------------ hero */}
        {/* Plain paper, no set dressing. Who, what, and the next step, then
            the badge. The headline is the LCP element: plain text in one
            node, painted on the first frame. */}
        <section
          aria-labelledby="hero-title"
          className="grid gap-12 pt-6 md:pt-10 lg:grid-cols-12 lg:gap-x-10 lg:items-center"
          id="about"
        >
          <div className="flex flex-col gap-7 lg:col-span-7">
            <p className="title-card [animation-delay:0.05s] flex flex-wrap items-center gap-x-3 gap-y-1 eyebrow text-text-muted">
              <span>{site.name}</span>
              <span aria-hidden="true">/</span>
              <span>AI engineer</span>
              <span aria-hidden="true">/</span>
              <LocalClock />
            </p>

            <h1
              className="text-[clamp(2.25rem,1.4rem+3.4vw,3.75rem)] leading-[1.04] font-medium tracking-[-0.035em] text-text-primary text-balance"
              id="hero-title"
            >
              <span className="title-card block [animation-delay:0.1s]">I build AI systems</span>
              <span className="title-card block [animation-delay:0.16s] text-text-muted">
                that keep working after the demo.
              </span>
            </h1>

            <p className="title-card [animation-delay:0.22s] font-body-lg text-body-lg text-text-secondary max-w-[54ch]">
              Agents, document search and full-stack AI apps, each with the
              tests that show where it holds and where it breaks. I&apos;m in my
              final year of Computer Science at {education.institution} and
              work on production AI at {currentJob.company}.
            </p>

            <div className="title-card [animation-delay:0.28s] flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  className={`${buttonStyles.primary} group`}
                  data-track={bookingEnabled ? "Booking CTA Clicked" : "Contact CTA Clicked"}
                  data-track-from="hero"
                  href={bookingHref}
                >
                  {bookingLabel}
                  <Icon
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                    name={bookingEnabled ? "calendar_today" : "arrow_forward"}
                    size={15}
                  />
                </Link>
                {/* Recruiters get their own first-screen action. */}
                <a
                  className={buttonStyles.secondary}
                  data-track="Resume Clicked"
                  data-track-from="hero"
                  href="/kunjshah_cv.pdf"
                  rel="noopener"
                  target="_blank"
                >
                  <Icon name="download" size={15} />
                  Resume
                </a>
              </div>
              <p className="flex items-start gap-2 font-body-sm text-body-sm text-text-secondary">
                <span aria-hidden="true" className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent-emerald" />
                <span>
                  Open to full-time AI roles, remote or relocating.{" "}
                  <Link
                    className="link-dots font-medium text-text-primary"
                    data-track="Hiring Path Clicked"
                    data-track-from="hero"
                    href="#experience"
                  >
                    See experience
                  </Link>
                </span>
              </p>
            </div>
          </div>

          <div className="theme-paper relative lg:col-span-5 flex justify-center pt-10 lg:pt-0">
            <HeroBadge />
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

        {/* ------------------------------------------------------------ about */}
        {/* Who is behind the work, in plain first person. Every fact is read
            from site-data (jobs, education, claim floors), so the bio can
            never drift from the rest of the site. */}
        <Section id="me" label="About" n="01" title="Final-year CS student, working AI engineer.">
          <div className="grid gap-10 xl:grid-cols-9 xl:gap-x-10">
            <div className="flex flex-col gap-5 font-body-lg text-body-lg text-text-secondary xl:col-span-5">
              <p>
                I&apos;m Kunj, {site.age}, studying Computer Science at{" "}
                {education.institution} in Ahmedabad. Most of my time goes into
                the part of AI products that demos skip: checking that an agent
                did what it says it did, making search show where an answer
                came from, and keeping logs that tell you which step broke.
              </p>
              <p>
                Since July I&apos;ve been at {currentJob.company}, building
                AI/ML features in Python and FastAPI services with React and
                Node on the front. Before that I spent three months at{" "}
                {previousJob.company} automating enterprise workflows with
                multi-agent systems.
              </p>
              <p>
                Outside work I contribute to code I don&apos;t own, write up
                what I learn, and take on freelance builds for founders when the
                scope is clear.
              </p>
              <Link className={cn(buttonStyles.link, "w-fit")} href="/about">
                Longer version <ArrowAffordance />
              </Link>
            </div>

            <div className="xl:col-span-4">
              <p className="eyebrow text-text-muted pb-3">Right now</p>
              <dl className="border-t border-border-hairline">
                {[
                  { term: "Work", detail: `${currentJob.role}, ${currentJob.company}`, meta: currentJob.period },
                  { term: "Study", detail: `${education.degree}, ${education.institution}`, meta: education.period },
                  { term: "Building", detail: "Walkcast Lab, which replays failed agent runs as CI fixtures", meta: "Open source" },
                  { term: "Measuring", detail: "BenchMax, reproducible LLM serving benchmarks", meta: "Research" },
                  { term: "Open to", detail: "Full-time AI engineering roles, remote or relocating", meta: "Graduating 2027" },
                ].map((row) => (
                  <div className="grid grid-cols-[5.5rem_1fr] gap-4 py-3.5 border-b border-border-hairline" key={row.term}>
                    <dt className="font-body-sm text-body-sm text-text-muted">{row.term}</dt>
                    <dd className="flex flex-col gap-0.5">
                      <span className="font-body-md text-body-md text-text-primary">{row.detail}</span>
                      <span className="font-label-meta text-[12px] text-text-muted">{row.meta}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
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

        {/* ------------------------------------------------------ experience */}
        <Section
          aside={
            <Link className={buttonStyles.link} href="/experience">
              Full history
            </Link>
          }
          id="experience"
          label="Experience"
          n="03"
          title="Where the work has happened."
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

        {/* ------------------------------------------------------ open source */}
        <Section
          aside={
            <Link className={buttonStyles.link} href="/open-source">
              All contributions
            </Link>
          }
          id="activity"
          label="Open source"
          n="04"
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

        {/* -------------------------------------------------------- services */}
        <Section
          id="services"
          label="Services"
          n="05"
          title="What I build for founders and small teams."
        >
          <ol className="border-t border-border-hairline">
            {services.map((service, i) => (
              <li className="grid gap-3 py-6 border-b border-border-hairline md:grid-cols-9 md:gap-x-8" key={service.title}>
                <span className="md:col-span-2 font-label-meta text-[12px] text-text-muted pt-1">
                  {String(i + 1).padStart(2, "0")} &middot; {service.pill}
                </span>
                <div className="md:col-span-7 flex flex-col gap-2">
                  <h3 className="font-body-lg text-body-lg font-medium text-text-primary">{service.title}</h3>
                  <p className="font-body-md text-body-md text-text-secondary max-w-[64ch]">
                    <span className="text-text-muted">{service.problem}</span> {service.deliverable}
                  </p>
                  <p className="font-body-sm text-body-sm text-text-primary border-l-2 border-signal pl-3">
                    {service.proof}
                  </p>
                  {servicePageFor(service.pill) && (
                    <Link
                      className={cn(buttonStyles.link, "w-fit")}
                      data-track="Service Page Clicked"
                      data-track-from="home-services"
                      href={servicePageFor(service.pill)!}
                    >
                      How I build {service.pill === "RAG" ? "RAG search" : "agents"} <ArrowAffordance />
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ol>

          {/* How a project runs, as one ruled row of four steps. */}
          <div>
            <p className="eyebrow text-text-muted pb-3">How a project runs</p>
            <ol className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
              {pilotSteps.map((step) => (
                <li className="flex flex-col gap-1.5 border-t border-text-primary pt-3 pb-6" key={step.number}>
                  <span className="font-label-meta text-[12px] text-text-muted">
                    {step.number} &middot; {step.meta}
                  </span>
                  <span className="font-body-md text-body-md font-medium text-text-primary">{step.title}</span>
                  <span className="font-body-sm text-body-sm text-text-secondary">{step.body}</span>
                </li>
              ))}
            </ol>
          </div>
        </Section>

        {/* ---------------------------------------------------------- pricing */}
        <Section
          id="pricing"
          label="Pricing"
          n="06"
          title="Fixed prices, agreed in writing before work starts."
        >
          <p className="-mt-4 font-body-lg text-body-lg text-text-secondary max-w-[60ch]">
            Starting ranges for a first project, quoted and invoiced in INR. The
            exact quote comes after the intro call. Paying from abroad is a Wise
            transfer into the INR invoice.
          </p>
          <ul className="border-b border-border-hairline">
            {[
              ...pricingTiers.map((t) => ({ name: t.name, body: t.body, price: t.price })),
              {
                name: "Reviews, debugging, retainers",
                body: "Hourly for one-off work, monthly for ongoing support.",
                price: "₹1,500/hr · ₹30,000–75,000/mo",
              },
            ].map((row) => (
              <li
                className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-t border-border-hairline py-4 md:grid-cols-[14rem_1fr_auto] md:items-baseline"
                key={row.name}
              >
                <span className="font-body-md text-body-md font-medium text-text-primary">{row.name}</span>
                <span className="font-label-meta text-[14px] text-text-primary text-right md:order-last" data-numeric>
                  {row.price}
                </span>
                <span className="col-span-2 md:col-span-1 font-body-sm text-body-sm text-text-secondary">{row.body}</span>
              </li>
            ))}
          </ul>
          <p className="-mt-6 font-body-sm text-body-sm text-text-muted">
            Every project includes: {pricingIncludes.join(", ").toLowerCase()}. Paid by UPI, bank transfer or Wise.
          </p>

          {clientProof.map((proof) => (
            <figure className="flex flex-col gap-4 border-l-2 border-text-primary pl-5 md:pl-6 max-w-[68ch]" key={proof.name}>
              <blockquote className="font-body-lg text-body-lg text-text-primary">
                &ldquo;{proof.quote}&rdquo;
              </blockquote>
              <figcaption className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-body-sm text-body-sm">
                <span className="font-medium text-text-primary">{proof.name}</span>
                <span className="text-text-muted">{proof.role}</span>
                {proof.href && (
                  <a
                    className="link-dots text-text-primary"
                    data-track="Client Work Clicked"
                    data-track-from={proof.name}
                    href={proof.href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    See the site
                  </a>
                )}
              </figcaption>
            </figure>
          ))}
        </Section>

        {/* ---------------------------------------------------------- writing */}
        <Section
          aside={
            <Link className={buttonStyles.link} href="/writing">
              All essays
            </Link>
          }
          id="writing"
          label="Writing"
          n="07"
          title="Notes from the work."
        >
          <ul className="border-t border-border-hairline">
            {essaysByDate.slice(0, 4).map((post) => (
              <li className="border-b border-border-hairline" key={post.slug}>
                <Link className="group grid gap-1 py-4 md:grid-cols-9 md:items-baseline md:gap-x-8" href={`/writing/${post.slug}`}>
                  <time className="md:col-span-2 font-label-meta text-[12px] text-text-muted" dateTime={post.date}>
                    {essayDateLabel(post.date)}
                  </time>
                  <span className="md:col-span-7 font-body-md text-body-md font-medium text-text-primary group-hover:underline decoration-1 underline-offset-4">
                    {post.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>

        {/* -------------------------------------------------------------- faq */}
        <Section id="faq" label="FAQ" n="08" title="Questions people ask first.">
          <div className="border-t border-border-hairline">
            {clientFaqs.map((faq) => (
              <details className="group border-b border-border-hairline" key={faq.question}>
                <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-4 font-body-md text-body-md font-medium text-text-primary [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span aria-hidden="true" className="font-label-meta text-text-muted transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pb-5 pr-8 font-body-md text-body-md text-text-secondary max-w-[64ch]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </Section>

        {/* ---------------------------------------------------------- contact */}
        <Section id="contact" label="Contact" n="09" title="Have something to build, or a role to fill?">
          <p className="-mt-4 font-body-lg text-body-lg text-text-secondary max-w-[56ch]">
            {bookingEnabled
              ? "Pick a 15-minute slot and tell me what you're working on. The call is free."
              : "Send two or three sentences about it. I reply within one working day, and the first 15-minute call is free."}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              className={`${buttonStyles.primary} group`}
              data-track={bookingEnabled ? "Booking CTA Clicked" : "Contact CTA Clicked"}
              data-track-from="home-cta"
              href={bookingHref}
            >
              {bookingLabel}
              <Icon
                className="transition-transform duration-300 group-hover:translate-x-0.5"
                name={bookingEnabled ? "calendar_today" : "arrow_forward"}
                size={15}
              />
            </Link>
            {hasPhone && whatsappHref && (
              <a
                className={buttonStyles.secondary}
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
            Hiring full-time?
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

/** The dedicated page for a service, when it has one. */
function servicePageFor(pill: string): string | undefined {
  return servicePages.find((page) => page.pill === pill)?.path;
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
