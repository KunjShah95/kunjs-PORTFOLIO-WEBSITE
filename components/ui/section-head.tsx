import type { ReactNode } from "react";

/**
 * Section opener: a heading that makes a claim, and one line that says what
 * the section is about, on the same left edge as the content below it.
 *
 * Shared by the home page and the freelance page, which now carries the
 * services, process, pricing, proof and FAQ sections that used to live on
 * the home page.
 */
export function SectionHead({
  title,
  id,
  aside,
  children,
}: {
  title: ReactNode;
  id: string;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="flex max-w-3xl flex-col items-start gap-4">
      <h2
        className="text-[clamp(1.75rem,1.3rem+1.8vw,2.75rem)] leading-[1.08] font-medium tracking-[-0.03em] text-text-primary text-balance"
        id={id}
      >
        {title}
      </h2>
      {children && (
        <p className="font-body-lg text-body-lg text-text-secondary max-w-[56ch]">
          {children}
        </p>
      )}
      {aside && <div className="pt-1">{aside}</div>}
    </div>
  );
}
