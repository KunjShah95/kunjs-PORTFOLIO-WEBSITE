"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { track } from "@vercel/analytics";
import { BrowserWindow } from "@/components/home/browser-window";
import { Icon } from "@/components/icon";
import { demoFocus, PHONE_MEDIA, savesData } from "@/lib/demo-video";
import { cn } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export type ReelItem = {
  slug: string;
  title: string;
  /** Path prefix for the recording and its poster. */
  video: string;
  address: string;
  summary: string;
};

/**
 * The hero's exhibit: recordings of the shipped products, one window, one tab
 * each. A recording that finishes hands over to the next, and its tab carries
 * the progress, so the strip explains its own movement.
 */
export function HeroReel({ items }: { items: readonly ReelItem[] }) {
  const [current, setCurrent] = useState(items[0].slug);
  // State, not a ref: a tab's panel can mount after `current` changes, and
  // playback has to start when the element arrives.
  const [video, setVideo] = useState<HTMLVideoElement | null>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const counted = useRef(new Set<string>());
  const active = items.find((item) => item.slug === current) ?? items[0];

  useEffect(() => {
    if (!video || savesData() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const paint = () => {
      const done = video.duration ? video.currentTime / video.duration : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${done})`;
      raf = requestAnimationFrame(paint);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(raf);
        if (!entry.isIntersecting) return video.pause();
        video.play().then(
          () => {
            if (counted.current.has(current)) return;
            counted.current.add(current);
            track("Project Demo Played", { project: current, from: "hero" });
          },
          () => {},
        );
        raf = requestAnimationFrame(paint);
      },
      { threshold: 0.2 },
    );
    observer.observe(video);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [current, video]);

  const next = () => {
    const i = items.findIndex((item) => item.slug === current);
    setCurrent(items[(i + 1) % items.length].slug);
  };

  return (
    <Tabs onValueChange={setCurrent} value={current}>
      <div className="mb-3 flex items-center justify-between gap-6">
        <TabsList
          aria-label="Shipped products"
          className="no-scrollbar -mx-4 gap-1 overflow-x-auto px-4 md:mx-0 md:px-0"
        >
          {items.map((item) => (
            <TabsTrigger
              className="relative -outline-offset-2 h-10 shrink-0 overflow-hidden rounded-lg px-3.5 text-body-sm text-text-primary/75 dark:text-text-primary pressable hover:text-text-primary data-[state=active]:bg-surface/65 data-[state=active]:font-medium data-[state=active]:text-text-primary"
              key={item.slug}
              value={item.slug}
            >
              {item.title}
              {item.slug === current && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-text-primary"
                  ref={barRef}
                />
              )}
            </TabsTrigger>
          ))}
        </TabsList>
        <Link
          className="group hidden h-10 shrink-0 items-center gap-1.5 text-body-sm font-medium text-text-primary md:inline-flex"
          href={`/projects/${active.slug}`}
        >
          Read the case study
          <Icon className="transition-transform duration-200 group-hover:translate-x-0.5" name="arrow_forward" size={15} />
        </Link>
      </div>

      {items.map((item, i) => (
        <TabsContent key={item.slug} value={item.slug}>
          <BrowserWindow address={item.address}>
            <div className="relative aspect-[6/5] overflow-hidden sm:aspect-[8/5] bg-surface-container">
              <Image
                alt={`${item.title}: ${item.summary}`}
                className={cn("object-cover", demoFocus(item.video))}
                fill
                priority={i === 0}
                sizes="(min-width: 1360px) 1180px, (min-width: 640px) 94vw, 125vw"
                src={`${item.video}.webp`}
              />
              <video
                aria-hidden="true"
                className={cn("absolute inset-0 size-full object-cover", demoFocus(item.video))}
                muted
                onEnded={next}
                playsInline
                preload="none"
                ref={setVideo}
                tabIndex={-1}
              >
                <source media={PHONE_MEDIA} src={`${item.video}-phone.webm`} type="video/webm" />
                <source media={PHONE_MEDIA} src={`${item.video}-phone.mp4`} type="video/mp4" />
                <source src={`${item.video}.webm`} type="video/webm" />
                <source src={`${item.video}.mp4`} type="video/mp4" />
              </video>
            </div>
          </BrowserWindow>
        </TabsContent>
      ))}
    </Tabs>
  );
}
