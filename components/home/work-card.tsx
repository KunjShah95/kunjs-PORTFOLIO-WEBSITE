import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { Atmosphere } from "@/components/atmosphere/atmosphere";
import { lookFor } from "@/components/atmosphere/palettes";
import { BrowserWindow, readableAddress } from "@/components/home/browser-window";
import { ReplayMatrix } from "@/components/home/replay-matrix";
import { DemoVideo } from "@/components/projects/demo-video";
import type { Project } from "@/lib/site-data";
import { cn } from "@/lib/utils";

/**
 * One case study: the product running on its own landscape, then what it is
 * and what it measured. The whole card is the link.
 */
export function WorkCard({
  project,
  wide = false,
  narrow = false,
}: {
  project: Project;
  wide?: boolean;
  /** Shares a row with a wider card: the window runs off the right edge so
      both pictures keep the same height. */
  narrow?: boolean;
}) {
  const { seed, ...palettes } = lookFor(project.slug);
  return (
    <Link className="group flex h-full flex-col rounded-3xl outline-offset-4" href={`/projects/${project.slug}`}>
      <div
        className={cn(
          "relative isolate overflow-hidden rounded-3xl px-4 pt-8 md:px-10 md:pt-14",
          wide ? "md:px-14 md:pt-20 lg:px-24" : "lg:h-[30rem]",
        )}
      >
        <Atmosphere {...palettes} className="-z-10" flute={30} rise={0.5} seed={seed} />
        <div
          className={cn(
            "translate-y-3 transition-transform duration-500 ease-(--ease-out) group-hover:translate-y-0",
            narrow && "lg:w-[145%]",
          )}
        >
          {project.video ? (
            <ViewTransition default="none" name={`project-media-${project.slug}`} share="morph">
              <BrowserWindow address={project.demo && readableAddress(project.demo)} className="rounded-b-none">
                <DemoVideo className="rounded-none border-0" controls={false} src={project.video} title={project.title} />
              </BrowserWindow>
            </ViewTransition>
          ) : (
            <div className="raised overflow-hidden rounded-t-xl bg-surface-card">
              <ReplayMatrix />
            </div>
          )}
        </div>
      </div>

      <div className={cn("grid gap-x-10 gap-y-4 pt-6", wide && "lg:grid-cols-12")}>
        <div className={cn(wide && "lg:col-span-7")}>
          <h3 className="text-[1.5rem] leading-tight font-medium tracking-[-0.025em] text-text-primary">{project.title}</h3>
          <p className="mt-2 max-w-[58ch] text-body-md text-text-secondary">{project.summary}</p>
        </div>
        <dl className={cn("grid grid-cols-3 gap-x-4 gap-y-3 sm:flex sm:flex-wrap sm:gap-x-8", wide && "lg:col-span-5 lg:justify-end")}>
          {project.metrics.map((metric) => (
            <div className="flex flex-col-reverse justify-end" key={metric.label}>
              <dt className="text-body-sm text-text-muted">{metric.label}</dt>
              <dd className="text-[1.25rem] leading-7 font-medium tracking-[-0.02em] text-text-primary" data-numeric>
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Link>
  );
}

/** The poster a row in the index shows on hover. */
export function ProjectPoster({ project }: { project: Project }) {
  const { seed, ...palettes } = lookFor(project.slug);
  return (
    <span className="relative isolate block size-full overflow-hidden">
      <Atmosphere {...palettes} className="-z-10" flute={18} seed={seed} />
      {project.video ? (
        <Image
          alt=""
          className="absolute top-5 left-5 w-[calc(100%-2.5rem)] rounded-lg media-edge"
          height={800}
          sizes="320px"
          src={`${project.video}.webp`}
          width={1280}
        />
      ) : (
        <span className="absolute inset-x-5 bottom-0 flex items-baseline justify-between gap-4 rounded-t-lg bg-surface-card px-4 py-3.5">
          <span className="text-body-sm text-text-secondary">{project.metrics[0].label}</span>
          <span className="text-[1.75rem] leading-none font-medium tracking-[-0.04em] text-text-primary">
            {project.metrics[0].value}
          </span>
        </span>
      )}
    </span>
  );
}
