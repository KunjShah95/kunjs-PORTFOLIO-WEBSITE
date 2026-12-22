import { ViewTransition } from "react";
import { Atmosphere } from "@/components/atmosphere/atmosphere";
import { lookFor } from "@/components/atmosphere/palettes";
import { BrowserWindow, readableAddress } from "@/components/home/browser-window";
import { ReplayMatrix } from "@/components/home/replay-matrix";
import { DemoVideo } from "@/components/projects/demo-video";
import type { Project } from "@/lib/site-data";
import { cn } from "@/lib/utils";

/** Whether the project has something to show besides its numbers. */
export const hasPicture = (project: Project) => Boolean(project.video) || project.slug === "walkcast";

/**
 * A project's picture: its recording in a window, over the project's own
 * landscape. Walkcast shows its regression table; a project with neither
 * shows what it measured, set as the picture.
 */
export function ProjectMedia({ project, large = false }: { project: Project; large?: boolean }) {
  const { seed, ...palettes } = lookFor(project.slug);
  return (
    <div
      className={cn(
        "relative isolate flex flex-col justify-end overflow-hidden rounded-3xl px-4 pt-8",
        large
          ? "md:px-14 md:pt-20 lg:px-24"
          : "sm:aspect-[8/5.6] sm:px-10 sm:pt-12 md:max-lg:aspect-[8/9] md:max-lg:px-5 md:max-lg:pt-6",
      )}
    >
      <Atmosphere {...palettes} className="-z-10" flute={large ? 38 : 30} rise={0.5} seed={seed} />
      {project.video ? (
        <ViewTransition default="none" name={`project-media-${project.slug}`} share="morph">
          <BrowserWindow address={project.demo && readableAddress(project.demo)} className="rounded-b-none">
            <DemoVideo className="rounded-none border-0" src={project.video} title={project.title} />
          </BrowserWindow>
        </ViewTransition>
      ) : project.slug === "walkcast" ? (
        <div className="raised overflow-hidden rounded-t-xl bg-surface-card">
          <ReplayMatrix />
        </div>
      ) : (
        <dl className="raised flex flex-col rounded-t-xl bg-surface-card px-5 pt-2 pb-3 md:px-7">
          {project.metrics.map((metric) => (
            <div
              className="flex items-baseline justify-between gap-6 border-b border-border-hairline py-3.5 last:border-b-0 md:py-4"
              key={metric.label}
            >
              <dt className="text-body-md text-text-secondary">{metric.label}</dt>
              <dd
                className="text-[clamp(1.5rem,1.2rem+1vw,2.25rem)] leading-none font-medium tracking-[-0.04em] text-text-primary"
                data-numeric
              >
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
