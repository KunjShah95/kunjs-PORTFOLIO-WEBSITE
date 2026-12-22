import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Section opener: a heading that makes a claim, and one line that says what
 * the section is about beside it.
 *
 * Shared by the home page and the freelance page, which now carries the
 * services, process, pricing, proof and FAQ sections that used to live on
 * the home page.
 */
export function SectionHead({
  title,
  id,
  aside,
  stacked = false,
  children,
}: {
  title: ReactNode;
  id: string;
  aside?: ReactNode;
  /** Keep the lead under the title, for a head that already sits in a column. */
  stacked?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={cn("grid gap-x-10 gap-y-4", !stacked && "lg:grid-cols-12 lg:items-end")}>
      <h2
        className={cn("max-w-[20ch] text-[clamp(2.25rem,1.5rem+2.4vw,3.75rem)] leading-[1.02] font-medium tracking-[-0.04em] text-balance text-text-primary", !stacked && "lg:col-span-7")}
        id={id}
      >
        {title}
      </h2>
      {(children || aside) && (
        <div className={cn("flex flex-col items-start gap-3", !stacked && "lg:col-span-5")}>
          {children && <p className="max-w-[52ch] text-body-lg text-text-secondary">{children}</p>}
          {aside}
        </div>
      )}
    </div>
  );
}
