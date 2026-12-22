"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/cn";

type Group = {
  name: string;
  projects: { slug: string; title: string; stack: string }[];
};

export function StackFilterList({ groups }: { groups: Group[] }) {
  const [selected, setSelected] = useState(0);
  const group = groups[selected];

  return (
    <div className="flex flex-col gap-5">
      <div aria-label="Tools" className="flex flex-wrap gap-1.5" role="group">
        {groups.map((g, i) => (
          <button
            aria-pressed={i === selected}
            className={cn(
              "h-10 rounded-[3px] border px-3.5 font-body-sm text-body-sm transition-colors",
              i === selected
                ? "border-primary bg-primary text-on-primary"
                : "border-border-hairline text-text-secondary hover:border-text-muted hover:text-text-primary",
            )}
            data-track="Stack Filter Used"
            data-track-from={g.name}
            key={g.name}
            onClick={() => setSelected(i)}
            type="button"
          >
            {g.name}
            <span className="ml-2 opacity-60" data-numeric>
              {g.projects.length}
            </span>
          </button>
        ))}
      </div>

      <p aria-live="polite" className="sr-only">
        {group.projects.length} projects use {group.name}
      </p>
      <ul className="border-t border-border-hairline" key={group.name}>
        {group.projects.map((p, i) => (
          <li className="stack-item border-b border-border-hairline" key={p.slug} style={{ animationDelay: `${i * 30}ms` }}>
            <Link className="group grid gap-1 py-3.5 md:grid-cols-9 md:items-baseline md:gap-x-8" href={`/projects/${p.slug}`}>
              <span className="font-body-md text-body-md font-medium text-text-primary decoration-1 underline-offset-4 group-hover:underline md:col-span-3">
                {p.title}
              </span>
              <span className="font-body-sm text-body-sm text-text-muted md:col-span-6">{p.stack}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
