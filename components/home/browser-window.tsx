import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** A quiet browser frame: enough chrome to say "this is live", no more. */
export function BrowserWindow({
  address,
  children,
  className,
}: {
  address?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("raised overflow-hidden rounded-xl bg-surface-card", className)}>
      <div aria-hidden="true" className="grid h-9 grid-cols-[1fr_auto_1fr] items-center gap-3 px-3.5">
        <span className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span className="size-2.5 rounded-full bg-surface-container-highest" key={i} />
          ))}
        </span>
        {address && (
          <span className="max-w-[24ch] truncate rounded-md bg-surface-container px-3 py-0.5 text-[12px] leading-5 text-text-muted sm:max-w-none">
            {address}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}

/** `https://www.example.com/path/` to `example.com/path`. */
export function readableAddress(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}
