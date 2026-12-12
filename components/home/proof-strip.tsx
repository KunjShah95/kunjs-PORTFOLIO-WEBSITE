"use client";

import { Count } from "@/components/stageshow/kit";
import Link from "next/link";

type ProofItem = {
  value: number;
  label: string;
  href: string;
};

/** The home page's linked proof points, with StageShow's restrained digit roll. */
export function ProofStrip({
  items,
  className,
}: {
  items: readonly ProofItem[];
  className?: string;
}) {
  return (
    <section aria-label="Track record" className={className}>
      <dl className="grid grid-cols-2 divide-x divide-y divide-border-hairline border-y border-border-hairline md:grid-cols-4 md:divide-y-0">
        {items.map((item) => (
          <div
            className="group relative flex min-h-28 flex-col-reverse justify-center gap-2 px-4 py-5 md:min-h-32 md:px-6 md:py-6"
            key={item.label}
          >
            <dt className="font-body-sm text-[13px] leading-5 text-text-muted transition-colors group-hover:text-text-primary md:text-sm">
              {item.label}
            </dt>
            <dd className="m-0 font-headline-lg text-[clamp(2.125rem,1.85rem+1vw,2.75rem)] leading-none tracking-[-0.035em] text-text-primary">
              <Count duration={560} stagger={42} value={item.value} />
            </dd>
            <Link
              aria-label={`View ${item.value} ${item.label} details`}
              className="absolute inset-0 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              href={item.href}
            />
          </div>
        ))}
      </dl>
    </section>
  );
}
