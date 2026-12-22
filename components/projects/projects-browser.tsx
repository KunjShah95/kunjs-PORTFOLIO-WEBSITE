"use client";

import {
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "@/lib/motion-client";
import { ActiveItemPill } from "@/components/primitives/ActiveItemPill";
import { Icon } from "@/components/icon";
import { hasPicture, ProjectMedia } from "@/components/projects/project-media";
import { EmptyState } from "@/components/ui/empty-state";
import { Tag } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";
import { EASE_OUT } from "@/lib/motion";
import { projectCategories, projects, systemCounts } from "@/lib/site-data";

/** Map a project's category onto a filter bucket. */
function buckets(project: (typeof projects)[number]): string[] {
  const { category, stack } = project;
  const tags: string[] = [];
  const c = category.toLowerCase();
  if (c.includes("agent")) tags.push("agents");
  if (c.includes("vision")) tags.push("vision");
  if (c.includes("full stack") || c.includes("career")) tags.push("fullstack");
  if (c.includes("ml") || c.includes("fairness") || c.includes("core"))
    tags.push("ml");
  if (stack.some((s) => /YOLO|OpenCV|CUDA|TensorRT/i.test(s))) tags.push("vision");
  if (stack.some((s) => /LangGraph|CrewAI|LangChain/i.test(s))) tags.push("agents");
  if (stack.some((s) => /React|Next\.js|FastAPI/i.test(s))) tags.push("fullstack");
  return tags;
}

/**
 * Filterable project archive. Category pills filter the grid, and each card
 * expands a detail panel with the build's challenges and lessons.
 */
/** Nothing to subscribe to: `useSyncExternalStore` is used only for its
 *  server (false) vs client (true) snapshot. */
const noopSubscribe = () => () => {};

export function ProjectsBrowser() {
  const [category, setCategory] = useState<string>("all");
  const filterRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const reduce = useReducedMotion();

  const visible = useMemo(
    () =>
      category === "all"
        ? projects
        : projects.filter((p) => buckets(p).includes(category)),
    [category],
  );

  // The highlight pill is measured and placed by JavaScript, so until the
  // page hydrates the active chip paints its own background. Without it the
  // server HTML showed "All 18" as white text on the page background.
  const hydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );

  return (
    <>
      <div
        aria-label="Filter projects"
        className="relative scroll-fade flex items-center gap-1.5 lg:gap-1 overflow-x-auto py-1 -mx-5 px-5 lg:mx-0 lg:px-1 lg:w-fit lg:rounded-xl lg:bg-surface-container no-scrollbar"
        ref={filterRef}
        role="group"
      >
        {projectCategories.map((cat) => {
          const active = cat.id === category;
          const count =
            cat.id === "all"
              ? projects.length
              : projects.filter((p) => buckets(p).includes(cat.id)).length;
          return (
            <button
              aria-pressed={active}
              className={cn(
                "relative z-10 h-11 lg:h-9 px-4 lg:px-3.5 rounded-lg text-body-sm whitespace-nowrap pressable",
                active
                  ? cn("text-on-primary", !hydrated && "bg-primary")
                  : "bg-surface-container md:bg-transparent text-text-secondary hover:text-text-primary",
              )}
              data-nav-href={cat.id}
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              type="button"
            >
              <span className="relative">
                {cat.label}{" "}
                <span className={active ? "opacity-80" : "text-text-muted"}>{count}</span>
              </span>
            </button>
          );
        })}
        <ActiveItemPill className="rounded-lg bg-primary" containerRef={filterRef} targetHref={category} />
      </div>

      <motion.section
        aria-label="Project list"
        className="grid grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-14 pt-8 md:grid-cols-2 lg:gap-y-20"
      >
        <AnimatePresence initial={false}>
        {visible.map((project) => {
          const isOpen = expanded === project.slug;
          return (
            <motion.article
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col h-full"
              exit={{ opacity: 0, scale: 0.97 }}
              initial={reduce ? false : { opacity: 0, scale: 0.97 }}
              key={project.slug}
              transition={{ duration: 0.25, ease: EASE_OUT }}
            >
              <ProjectMedia project={project} />
              <p className="mt-6 text-body-sm text-text-muted">
                {project.category}
                <span className="mx-1.5">&middot;</span>
                {project.status}
              </p>
              <h2 className="mt-1.5 text-[1.75rem] leading-tight font-medium tracking-[-0.03em] text-text-primary">
                <Link className="link-draw max-sm:inline-flex max-sm:min-h-11 max-sm:items-center" href={`/projects/${project.slug}`}>
                  {project.title}
                </Link>
              </h2>

              <p className="mt-2 max-w-[58ch] text-body-md text-pretty text-text-secondary">{project.summary}</p>

              {hasPicture(project) && (
                <dl className="mt-5 grid grid-cols-3 gap-x-4 gap-y-3 lg:flex lg:flex-wrap lg:gap-x-8">
                  {project.metrics.map((metric) => (
                    <div className="flex flex-col-reverse justify-end" key={metric.label}>
                      <dt className="text-body-sm text-text-muted">{metric.label}</dt>
                      <dd className="text-[1.25rem] leading-7 font-medium tracking-[-0.02em] text-text-primary" data-numeric>
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              <div className="mt-5 mb-4 hidden flex-wrap gap-1.5 lg:flex">
                {project.stack.map((tech) => (
                  <Tag key={tech}>{tech}</Tag>
                ))}
              </div>

              <div className="flex items-center gap-1 mt-auto -ml-2 flex-wrap max-lg:pt-2">
                <Link
                  className="group/btn inline-flex items-center gap-1 h-11 px-2 rounded-lg font-body-sm text-body-sm font-medium text-text-primary hover:bg-surface-container active:scale-[0.97] transition-all"
                  href={`/projects/${project.slug}`}
                >
                  Case study
                  <Icon className="transition-transform duration-300 group-hover/btn:translate-x-0.5" name="arrow_forward" size={15} />
                </Link>
                {project.demo && (
                  <a
                    className="group/btn inline-flex items-center gap-1 h-11 px-2 rounded-lg font-body-sm text-body-sm font-medium text-text-secondary hover:text-text-primary hover:bg-surface-container active:scale-[0.97] transition-all"
                    href={project.demo}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Live demo
                    <Icon className="transition-transform duration-300 group-hover/btn:-translate-y-px group-hover/btn:translate-x-px" name="arrow_outward" size={15} />
                  </a>
                )}
                {project.github && (
                  <a
                    className="group/btn inline-flex items-center gap-1 h-11 px-2 rounded-lg font-body-sm text-body-sm font-medium text-text-secondary hover:text-text-primary hover:bg-surface-container active:scale-[0.97] transition-all"
                    href={project.github}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Source
                    <Icon className="transition-transform duration-300 group-hover/btn:-translate-y-px group-hover/btn:translate-x-px" name="arrow_outward" size={15} />
                  </a>
                )}
                <button
                  aria-expanded={isOpen}
                  className="inline-flex max-lg:hidden items-center gap-1 h-11 px-2 ml-auto rounded-lg font-body-sm text-body-sm font-medium text-text-secondary hover:text-text-primary hover:bg-surface-container active:scale-[0.97] transition-all"
                  onClick={() => setExpanded(isOpen ? null : project.slug)}
                  type="button"
                >
                  {isOpen ? "Hide notes" : "Build notes"}
                  <span className={cn("transition-transform duration-300", isOpen && "rotate-180")}>
                    <Icon name="expand_more" size={16} />
                  </span>
                </button>
              </div>

              <AnimatePresence initial={false}>
              {isOpen && (
              <motion.div
                animate={{ height: "auto", opacity: 1 }}
                className="overflow-hidden"
                exit={{ height: 0, opacity: 0 }}
                initial={{ height: 0, opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.25, ease: EASE_OUT }}
              >
              <div className="flex flex-col gap-3 mt-3 bg-surface-container-low p-4 rounded-xl">
                <div>
                  <span className="font-body-sm text-body-sm text-text-primary">
                    How it works
                  </span>
                  <p className="font-body-sm text-body-sm text-text-secondary mt-1">
                    {project.body}
                  </p>
                </div>
                {project.challenges && (
                  <div>
                    <span className="font-body-sm text-body-sm text-text-primary">
                      Challenges
                    </span>
                    <p className="font-body-sm text-body-sm text-text-secondary mt-1">
                      {project.challenges}
                    </p>
                  </div>
                )}
                {project.lessons && (
                  <div>
                    <span className="font-body-sm text-body-sm text-text-primary">
                      What I Learned
                    </span>
                    <p className="font-body-sm text-body-sm text-text-secondary mt-1">
                      {project.lessons}
                    </p>
                  </div>
                )}
              </div>
              </motion.div>
              )}
              </AnimatePresence>
            </motion.article>
          );
        })}
        </AnimatePresence>

        {visible.length === 0 && (
          <EmptyState
            action={
              <button
                className="h-10 px-4 rounded-lg bg-primary text-on-primary font-body-sm text-body-sm font-medium hover:bg-primary-container active:scale-[0.98] transition-all"
                onClick={() => setCategory("all")}
                type="button"
              >
                Show all {projects.length} projects
              </button>
            }
            body="Nothing is filed under this category yet. The full archive has everything else."
            className="md:col-span-2"
            title="No projects here yet."
          />
        )}
      </motion.section>
    </>
  );
}

/** Small live-status strip reused by the projects header. */
export function ShippedStatus() {
  return (
    <span className="font-body-sm text-body-sm text-text-muted">
      {systemCounts.built} systems built, {systemCounts.shipped} shipped
    </span>
  );
}

/** Link to a project's source repo, used in compact index rows. */
export function ProjectSourceLink({ href }: { href: string }) {
  return (
    <Link
      aria-label="View source"
      className="text-text-muted hover:text-text-primary transition-colors"
      href={href}
      rel="noopener noreferrer"
      target="_blank"
    >
      <Icon name="arrow_outward" size={14} />
    </Link>
  );
}
