import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Section opener, centred: mono eyebrow, a heading that makes a claim, and
 * one line that says what the section is about. The "view all" link sits
 * under the line, so the head reads as one centred unit.
 *
 * Shared by the home page and the freelance page, which now carries the
 * services, process, pricing, proof and FAQ sections that used to live on
 * the home page.
 */
export function SectionHead({
  eyebrow,
  title,
  id,
  aside,
  align = "center",
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  id: string;
  aside?: ReactNode;
  align?: "center" | "start";
  children?: ReactNode;
}) {
  const center = align === "center";
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        center ? "items-center text-center mx-auto max-w-4xl" : "items-start max-w-3xl",
      )}
    >
      <span className="eyebrow text-text-muted">{eyebrow}</span>
      <h2
        className="text-[clamp(2.5rem,1.4rem+4.4vw,4.75rem)] leading-[0.98] font-semibold tracking-[-0.05em] text-text-primary text-balance"
        id={id}
      >
        {title}
      </h2>
      {children && (
        <p className="font-body-lg text-body-lg text-text-secondary max-w-[56ch] text-balance">
          {children}
        </p>
      )}
      {aside && <div className="pt-1">{aside}</div>}
    </div>
  );
}
