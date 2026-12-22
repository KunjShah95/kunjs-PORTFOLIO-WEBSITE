"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/motion-client";
import { track } from "@vercel/analytics";
import { demoFocus, PHONE_MEDIA, savesData } from "@/lib/demo-video";
import { cn } from "@/lib/utils";

/**
 * Muted, looping product demo. Nothing downloads until the card nears the
 * viewport, and playback pauses again once it scrolls away. Reduced-motion
 * visitors get the poster plus native controls instead of autoplay. Pass
 * `controls={false}` when the video sits inside a link, so the native
 * controls never nest an interactive element inside the anchor. Slow or
 * metered connections keep the poster.
 */
export function DemoVideo({
  src,
  title,
  className,
  controls = true,
}: {
  src: string;
  title: string;
  className?: string;
  controls?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  /** Latched on the first play that actually succeeds, so one card counts once. */
  const counted = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || reduce || savesData()) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Counted on fulfilment, not on entry: a rejected autoplay (reduced
          // data, low power, blocked policy) never reached the visitor, and the
          // observer fires repeatedly as the card moves through the viewport.
          video.play().then(
            () => {
              if (counted.current) return;
              counted.current = true;
              track("Project Demo Played", { project: title });
            },
            () => {},
          );
        } else video.pause();
      },
      { rootMargin: "200px 0px", threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduce, title]);

  return (
    <video
      aria-label={`${title} 30-second product demo`}
      className={cn(
        "w-full aspect-[6/5] rounded-xl border border-border-hairline bg-surface-container object-cover sm:aspect-[8/5]",
        demoFocus(src),
        className,
      )}
      controls={controls && !!reduce}
      loop
      muted
      playsInline
      // WebP posters: `scripts/record-demos.mjs` still writes the `.jpg`
      // alongside each recording, but this is the only file the browser ever
      // fetches, and WebP is ~55% smaller at the same visual quality. The
      // project already targets Safari 16.4+, where WebP is universal.
      poster={`${src}.webp`}
      preload="none"
      ref={ref}
    >
      <source media={PHONE_MEDIA} src={`${src}-phone.webm`} type="video/webm" />
      <source media={PHONE_MEDIA} src={`${src}-phone.mp4`} type="video/mp4" />
      <source src={`${src}.webm`} type="video/webm" />
      <source src={`${src}.mp4`} type="video/mp4" />
    </video>
  );
}
