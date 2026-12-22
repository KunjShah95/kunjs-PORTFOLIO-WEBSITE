import { useId, type ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Page header shared by every sub-page: the claim at display size, with the
 * lead paragraph sitting on its last line. Stacks on narrow screens.
 */
export function PageIntro({
  title,
  lead,
  children,
  className,
}: {
  title: ReactNode;
  lead?: ReactNode;
  /** Optional slot under the lead, e.g. a count or a source link. */
  children?: ReactNode;
  className?: string;
}) {
  // Every section is named after its heading so agents and screen readers
  // can tell the page's parts apart without reading them.
  const headingId = useId();
  return (
    <section
      aria-labelledby={headingId}
      className={cn("grid gap-x-10 gap-y-6 pb-2 md:pb-6 lg:grid-cols-12 lg:items-end", className)}
    >
      <h1
        className="settle max-w-[17ch] text-[clamp(2.5rem,1.5rem+3.8vw,4.75rem)] leading-[1] font-medium tracking-[-0.04em] text-balance text-text-primary lg:col-span-7"
        id={headingId}
      >
        {title}
      </h1>
      <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:pb-1.5">
        {lead && <p className="max-w-[54ch] text-body-lg text-text-secondary">{lead}</p>}
        {children && <div className="flex flex-wrap items-center gap-3">{children}</div>}
      </div>
    </section>
  );
}

/**
 * Titled block. `rail` keeps the heading beside its content while it scrolls,
 * for text and short lists; `stacked` puts it above, for grids and tables
 * that need the full width.
 */
export function PageSection({
  layout = "rail",
  title,
  meta,
  children,
  className,
  id,
}: {
  layout?: "rail" | "stacked";
  title: ReactNode;
  /** Secondary line under the title: a count or a "view all" link. */
  meta?: ReactNode;
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  const headingId = useId();
  const rail = layout === "rail";
  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        "scroll-mt-24",
        rail ? "grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-7 lg:grid-cols-12" : "flex flex-col gap-8 md:gap-10",
        className,
      )}
      id={id}
    >
      <div
        className={cn(
          "min-w-0",
          rail
            ? "flex flex-col items-start gap-3 self-start lg:sticky lg:top-28 lg:col-span-4"
            : "flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2",
        )}
      >
        <h2
          className="text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] leading-[1.08] font-medium tracking-[-0.035em] text-balance text-text-primary"
          id={headingId}
        >
          {title}
        </h2>
        {meta && <div className="min-w-0 max-w-[44ch] text-body-md text-text-muted">{meta}</div>}
      </div>
      <div className={cn("stack-block min-w-0", rail && "lg:col-span-8")}>{children}</div>
    </section>
  );
}

/** "View all" style link used in section rails. */
export function RailLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      className="group -my-3 py-3 inline-flex items-center gap-1 text-text-secondary hover:text-text-primary transition-colors"
      href={href}
    >
      <span className="link-draw">{children}</span>
      <span
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:translate-x-0.5"
      >
        &rarr;
      </span>
    </Link>
  );
}
