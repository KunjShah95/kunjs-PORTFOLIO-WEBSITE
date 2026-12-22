import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/shell/page-shell";
import { DemoVideo } from "@/components/projects/demo-video";
import { DeepDive } from "@/components/projects/deep-dive";
import { TracingBeam } from "@/components/projects/tracing-beam";
import { AgentTrace } from "@/components/home/agent-trace";
import { Icon } from "@/components/icon";
import { Reveal } from "@/components/primitives/Reveal";
import { CopyEmailRow } from "@/components/ui/copy-email";
import { ProofLinks } from "@/components/ui/proof-links";
import { CtaBand, StatStrip, buttonStyles } from "@/components/ui/blocks";
import { PageSection } from "@/components/ui/page-intro";
import { Tag } from "@/components/ui/primitives";
import { JsonLd, breadcrumbJsonLd, faqPageJsonLd } from "@/components/seo/json-ld";
import { PeopleAlsoAsk } from "@/components/people-also-ask";
import { projectPaa } from "@/lib/paa";
import { projectVideo, videoObjectJsonLd } from "@/lib/project-video";
import { essaysForProject } from "@/lib/related";
import { essayDateLabel } from "@/lib/essays";
import { ORIGIN } from "@/lib/routes";
import { pageMeta } from "@/lib/seo";
import { principles, projectBySlug, projects, site } from "@/lib/site-data";

/** Every case study is known at build time; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(
  props: PageProps<"/projects/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = projectBySlug(slug);
  if (!project) return {};

  // A title that already contains its category (e.g. "Computer Vision for
  // Railway Inspection") would stutter as "Computer Vision for Railway
  // Inspection: Computer Vision case study", so it ships alone.
  const metaTitle = project.title.toLowerCase().includes(project.category.toLowerCase())
    ? project.title
    : `${project.title}: ${project.category} case study`;

  // Descriptions under ~110 characters get flagged as thin and are often
  // replaced by the engine. Pad them with the stack, which is factual.
  const stack = project.stack.slice(0, 3);
  const stackList =
    stack.length > 1 ? `${stack.slice(0, -1).join(", ")} and ${stack[stack.length - 1]}` : stack[0];
  const description =
    project.description.length < 110 && stackList
      ? `${project.description} Built with ${stackList}.`
      : project.description;

  return pageMeta({
    path: `/projects/${project.slug}`,
    title: metaTitle,
    description,
    keywords: [project.title, project.category, ...project.stack],
    ogTitle: `${project.title}: case study by ${site.name}`,
    ogDescription: project.summary,
    // Rendered by the sibling `opengraph-image.tsx`: the project name and
    // its key result, instead of the one generic site card every case
    // study used to share into LinkedIn and X.
    image: {
      url: `${ORIGIN}/projects/${project.slug}/opengraph-image`,
      width: 1200,
      height: 630,
      alt: `${project.title} by ${site.name}: ${project.metrics[0].label} ${project.metrics[0].value}`,
    },
  });
}

const external = { rel: "noopener noreferrer", target: "_blank" } as const;

export default async function ProjectCaseStudyPage(
  props: PageProps<"/projects/[slug]">,
) {
  const { slug } = await props.params;
  const project = projectBySlug(slug);
  if (!project) notFound();

  const path = `/projects/${project.slug}`;
  const url = `${ORIGIN}${path}`;

  // The manifesto cites shipped systems as evidence for each principle. Show
  // the reverse link here, so a claim and the system behind it point at each
  // other.
  const provenPrinciples = principles
    .map((principle) => ({
      title: principle.title,
      claims: principle.ships
        .filter((ship) => ship.project === project.slug)
        .map((ship) => ship.claim),
    }))
    .filter((principle) => principle.claims.length > 0);

  const i = projects.findIndex((p) => p.slug === project.slug);
  const prev = i > 0 ? projects[i - 1] : null;
  const next = i < projects.length - 1 ? projects[i + 1] : null;
  const paa = projectPaa(project);
  const video = projectVideo(project);
  const writing = essaysForProject(project);

  // Reads in the order a reviewer checks a claim: who built it, how it works,
  // what was hard, how it is verified, where it falls short, what it taught.
  const sections = [
    { title: "My role", body: project.role },
    { title: "How it works", body: project.body },
    { title: "The hard part", body: project.challenges },
    { title: "How it's tested", body: project.evaluation },
    { title: "Limitations", body: project.limitations },
    { title: "What I learned", body: project.lessons },
  ].filter((section): section is { title: string; body: string } => Boolean(section.body));

  return (
    <PageShell>
      <TracingBeam />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "" },
          { name: "Projects", path: "/projects" },
          { name: project.title, path },
        ])}
      />
      {paa.length > 0 && <JsonLd data={faqPageJsonLd(paa)} />}
      {/* Marks this case study as the demo's watch page, so Google indexes the
          recording here rather than flagging it as a preview elsewhere. */}
      {video && <JsonLd data={videoObjectJsonLd(video)} />}
      {/* Ahrefs classifies these pages as product pages. Describe the shipped
          system as a product without inventing a price or a review. */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          "@id": `${url}#product`,
          url,
          name: project.title,
          description: project.description,
          category: project.category,
          brand: { "@type": "Brand", name: site.name },
          ...(project.github ? { sameAs: project.github } : {}),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          "@id": `${url}#case-study`,
          url,
          name: `${project.title} case study`,
          headline: project.title,
          description: project.description,
          inLanguage: "en-IN",
          keywords: project.stack.join(", "),
          ...(project.github ? { codeRepository: project.github } : {}),
          author: { "@id": `${ORIGIN}/#person` },
          isPartOf: { "@id": `${ORIGIN}/#website` },
          ...(video ? { video: { "@id": `${url}#demo-video` } } : {}),
          about: {
            "@type": "SoftwareApplication",
            name: project.title,
            applicationCategory: project.category,
            ...(project.demo ? { url: project.demo } : {}),
            ...(project.github ? { sameAs: project.github } : {}),
          },
        }}
      />

      <div className="stack-page">
        {/* ----------------------------------------------------------- intro */}
        <Reveal aria-labelledby="case-study-title" as="section" className="flex flex-col gap-4 md:gap-5 pt-space-xs max-w-3xl" y={12}>
          <Link
            className="group -my-3 py-3 inline-flex w-fit items-center gap-1.5 font-body-sm text-body-sm text-text-muted hover:text-text-primary transition-colors"
            href="/projects"
          >
            <Icon
              className="rotate-180 transition-transform duration-300 group-hover:-translate-x-0.5"
              name="arrow_forward"
              size={14}
            />
            All projects
          </Link>
          <p className="font-body-sm text-body-sm text-text-muted">
            {project.category}
            <span className="mx-1.5 text-border-dotted">/</span>
            {project.status}
          </p>
          <h1
            className="font-headline-xl-mobile text-headline-xl-mobile text-text-primary tracking-tight"
            id="case-study-title"
          >
            {project.title}
          </h1>
          <p className="font-body-lg text-body-lg text-text-secondary max-w-[60ch]">
            {project.description}
          </p>
          {/* Everything a visitor needs in the first ten seconds: the live
              thing, the source, the proof about the person, and the way to
              reach them. The case study below is for whoever wants the
              detail — nobody should have to scroll to the bottom of it to
              find out how to get in touch. */}
          <div className="flex flex-col gap-3 pt-1">
            {(project.demo || project.github) && (
              <div className="flex flex-wrap items-center gap-3">
                {project.demo && (
                  <a
                    className={`${buttonStyles.primary} group`}
                    data-track="Project Demo Opened"
                    data-track-from={project.slug}
                    href={project.demo}
                    {...external}
                  >
                    Live demo
                    <Icon
                      className="transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-px"
                      name="arrow_outward"
                      size={15}
                    />
                  </a>
                )}
                {project.github && (
                  <a
                    className={`${buttonStyles.secondary} group`}
                    data-track="Project Source Opened"
                    data-track-from={project.slug}
                    href={project.github}
                    {...external}
                  >
                    Source code
                    <Icon
                      className="transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-px"
                      name="arrow_outward"
                      size={15}
                    />
                  </a>
                )}
              </div>
            )}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <ProofLinks from="case-study" />
              {/* One black button per screen: the live demo leads, so
                  contact sits here as a quiet link (the full call to
                  action closes the page). */}
              <Link
                className={`${buttonStyles.link} group`}
                data-track="Contact CTA Clicked"
                data-track-from={project.slug}
                href="/contact#inquiryForm"
              >
                Discuss a project
                <Icon
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                  name="arrow_forward"
                  size={15}
                />
              </Link>
            </div>
          </div>
        </Reveal>

        {project.video && (
          <ViewTransition default="none" name={`project-media-${project.slug}`} share="morph">
            <DemoVideo src={project.video} title={project.title} />
          </ViewTransition>
        )}

        {/* Walkcast has no recording; its lead visual is the replay artifact
            itself — a failed run checked step by step against the app's
            records. Bare, because the page around it already carries the
            Walkcast Lab results link in prose. */}
        {project.slug === "walkcast" && (
          <div className="relative overflow-hidden rounded-2xl border border-border-hairline bg-surface-container p-3 sm:p-6">
            <div aria-hidden="true" className="bg-grid absolute inset-0" />
            <AgentTrace bare className="relative mx-auto max-w-[620px]" />
          </div>
        )}

        <StatStrip items={project.metrics} tone="plain" />

        {/* ------------------------------------------------------ narrative */}
        {sections.map((section) => (
          <PageSection key={section.title} title={section.title}>
            <p className="font-body-lg text-body-lg text-text-secondary max-w-[68ch]">
              {section.body}
            </p>
          </PageSection>
        ))}

        {project.deepDive && <DeepDive data={project.deepDive} github={project.github} />}

        <PageSection meta={`${project.stack.length} components`} title="Stack">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </div>
        </PageSection>

        {provenPrinciples.length > 0 && (
          <PageSection
            meta={<Link className={buttonStyles.link} href="/manifesto">Read the manifesto</Link>}
            title="Principles it proves"
          >
            <ul className="flex flex-col">
              {provenPrinciples.map((principle) => (
                <li className="flex flex-col gap-2 py-5 border-b border-border-hairline first:pt-0" key={principle.title}>
                  <span className="font-headline-md text-headline-md text-text-primary">
                    {principle.title}
                  </span>
                  {principle.claims.map((claim) => (
                    <span className="font-body-md text-body-md text-text-secondary" key={claim}>
                      {claim}
                    </span>
                  ))}
                </li>
              ))}
            </ul>
          </PageSection>
        )}

        {/* The essays that explain the ideas this system is built on. */}
        {writing.length > 0 && (
          <PageSection
            meta={<Link className={buttonStyles.link} href="/writing">All essays</Link>}
            title="Writing behind it"
          >
            <ul className="flex flex-col border-t border-border-hairline">
              {writing.map((essay) => (
                <li className="border-b border-border-hairline" key={essay.slug}>
                  <Link
                    className="group flex flex-col gap-1.5 py-5"
                    data-track="Related Essay Clicked"
                    data-track-from={project.slug}
                    href={`/writing/${essay.slug}`}
                  >
                    <span className="font-label-meta text-label-meta text-text-muted">
                      {essayDateLabel(essay.date)} · {essay.readMinutes} min read
                    </span>
                    <span className="font-headline-md text-headline-md text-text-primary transition-transform duration-300 group-hover:translate-x-1">
                      {essay.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </PageSection>
        )}

        <PeopleAlsoAsk items={paa} />

        {/* ------------------------------------------------- prev / next */}
        <nav aria-label="More case studies" className="w-full">
          <ul className="w-full flex items-stretch gap-2 md:gap-4">
          {[prev, next].map((neighbour, n) =>
            neighbour ? (
              <li className="flex flex-1 min-w-0" key={neighbour.slug}>
              <Link
                className={`group lift flex-1 flex flex-col gap-1 p-space-md md:p-6 rounded-2xl bg-surface-card border border-border-hairline min-w-0 ${n === 1 ? "text-right" : "text-left"}`}
                href={`/projects/${neighbour.slug}`}
                rel={n === 0 ? "prev" : "next"}
              >
                <span className="font-body-sm text-body-sm text-text-muted">
                  {n === 0 ? "Previous" : "Next"} case study
                </span>
                <span className="font-headline-md text-headline-md md:text-headline-lg text-text-primary truncate">
                  {neighbour.title}
                </span>
              </Link>
              </li>
            ) : (
              <li aria-hidden="true" className="flex-1" key={n} />
            ),
          )}
          </ul>
        </nav>

        <CtaBand
          body="Tell me what you're building, the constraints you're working with, and where it breaks. I reply within a day."
          title={`Need a system like ${project.title}?`}
        >
          <Link
            className={buttonStyles.primary}
            data-track="Contact CTA Clicked"
            data-track-from={project.slug}
            href="/contact#inquiryForm"
          >
            Discuss a project
          </Link>
          <CopyEmailRow className="w-full sm:w-auto" />
        </CtaBand>
      </div>
    </PageShell>
  );
}
