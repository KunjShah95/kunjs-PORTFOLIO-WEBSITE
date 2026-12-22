import { useId, type ReactNode } from "react";
import Link from "next/link";
import { Atmosphere } from "@/components/atmosphere/atmosphere";
import { scenes } from "@/components/atmosphere/palettes";
import { buttonVariants } from "@/components/ui/button";
import { CountUp } from "@/components/primitives/CountUp";
import { cn } from "@/lib/utils";

/**
 * Headline numbers in a row. A label can run long, so the grid drops to two
 * columns on a phone rather than squeezing four across.
 */
export function StatStrip({
  items,
  tone = "plain",
  className,
}: {
  /** `href` turns a tile into a link to the evidence behind the number. */
  items: readonly { value: string; label: string; href?: string }[];
  tone?: "card" | "plain";
  className?: string;
}) {
  const wide =
    items.length >= 5 ? "md:grid-cols-5" : items.length === 4 ? "md:grid-cols-4" : items.length === 3 ? "grid-cols-3" : "";
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6",
        wide,
        tone === "card" && "rounded-2xl bg-surface-container p-6 md:p-8",
        className,
      )}
    >
      {items.map((item) => {
        const content = (
          <>
            <CountUp
              className="text-[clamp(1.875rem,1.4rem+2vw,3.25rem)] leading-none font-medium tracking-[-0.045em] text-text-primary"
              value={item.value}
            />
            <span
              className={cn(
                "text-body-sm break-words text-text-secondary sm:text-body-md",
                item.href &&
                  "underline decoration-transparent underline-offset-4 transition-colors duration-150 group-hover:decoration-current",
              )}
            >
              {item.label}
            </span>
          </>
        );
        return item.href ? (
          <Link className="group flex min-w-0 flex-col gap-3 rounded-lg outline-offset-4" href={item.href} key={item.label}>
            {content}
          </Link>
        ) : (
          <div className="flex min-w-0 flex-col gap-3" key={item.label}>
            {content}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Closing call to action: the same dusk landscape on every page, so the ask
 * always looks the same and is never mistaken for another section.
 */
export function CtaBand({
  title,
  body,
  children,
  footnote,
  className,
}: {
  title: ReactNode;
  body?: ReactNode;
  children?: ReactNode;
  /** Small line under the actions, e.g. the recruiter path. */
  footnote?: ReactNode;
  className?: string;
}) {
  const headingId = useId();
  return (
    <section
      aria-labelledby={headingId}
      className={cn("theme-ink relative isolate overflow-hidden rounded-3xl text-text-primary", className)}
    >
      <Atmosphere {...scenes.close} className="-z-10" flute={34} rise={0.24} seed={9} />
      <div aria-hidden="true" className="dusk-shade absolute inset-0 -z-10" />
      <div className="flex min-h-[32rem] max-w-3xl flex-col items-start gap-6 px-5 py-12 md:min-h-[36rem] md:px-14 md:py-16">
        <h2
          className="text-[clamp(2.25rem,1.5rem+3vw,4rem)] leading-[1] font-medium tracking-[-0.04em] text-balance text-white"
          id={headingId}
        >
          {title}
        </h2>
        {body && <p className="max-w-[52ch] text-body-lg text-white/90">{body}</p>}
        {children && <div className="flex w-full flex-wrap items-center gap-2.5 pt-2">{children}</div>}
        {footnote && <div className="text-body-sm text-white/90">{footnote}</div>}
      </div>
    </section>
  );
}

/** Class strings for links that look like buttons, from the shadcn variants. */
export const buttonStyles = {
  primary: buttonVariants({ variant: "primary" }),
  secondary: buttonVariants({ variant: "secondary" }),
  link: "link-dots link-dots-mid -my-1 inline-flex min-h-11 items-center gap-1.5 py-1 text-body-sm font-medium text-text-primary",
} as const;
