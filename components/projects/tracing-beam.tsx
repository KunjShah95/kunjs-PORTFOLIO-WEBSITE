"use client";

import { motion, useScroll, useSpring } from "@/lib/motion-client";
import { useHydratedReducedMotion } from "@/lib/use-reduced-motion";

/**
 * The reading rail for long case studies: a hairline track down the left
 * edge of the viewport with the site's one accent filling it as the page
 * scrolls, so progress through a 4,000-word study is visible at a glance
 * instead of being inferred from the header's progress rule.
 *
 * Desktop only — on a phone the rail would sit on top of the text column.
 * Reduced motion gets the bare track with no fill animation.
 */
export function TracingBeam() {
  const reduce = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-24 left-5 top-28 z-30 hidden w-px bg-border-hairline lg:block xl:left-8"
    >
      {!reduce && (
        <motion.div
          className="h-full w-full origin-top bg-signal"
          style={{ scaleY }}
        />
      )}
    </div>
  );
}
