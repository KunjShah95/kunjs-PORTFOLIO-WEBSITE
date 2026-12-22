import Link from "next/link";
import { Atmosphere } from "@/components/atmosphere/atmosphere";
import { scenes } from "@/components/atmosphere/palettes";
import { readableAddress } from "@/components/home/browser-window";
import { HeroReel } from "@/components/home/hero-reel";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/site-data";

const reel = ["onramp", "engineeros", "estate360", "archmind-ai", "lattice"];

const items = reel.flatMap((slug) => {
  const p = projects.find((project) => project.slug === slug);
  return p?.video && p.demo
    ? [{ slug, title: p.title, video: p.video, address: readableAddress(p.demo), summary: p.summary }]
    : [];
});

/** The claim, who is making it, and the products running underneath. */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative p-2" id="about">
      <div className="relative isolate overflow-hidden rounded-3xl">
        <Atmosphere {...scenes.hero} className="-z-10" flute={38} mode="drift" rise={0.6} seed={2} />

        <div className="mx-auto w-full max-w-[82rem] px-4 pt-28 md:px-8 md:pt-36 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h1
              className="settle max-w-[15ch] text-[clamp(2.75rem,1.5rem+4.6vw,5.5rem)] leading-[0.98] font-medium tracking-[-0.04em] text-text-primary lg:col-span-8"
              id="hero-title"
            >
              I build AI agents and check what they actually did.
            </h1>
            <div className="settle flex flex-col gap-6 lg:col-span-4 lg:pb-2" style={{ "--settle": "60ms" } as React.CSSProperties}>
              <p className="max-w-[40ch] text-body-lg text-text-primary/85">
                I&apos;m Kunj Shah, an AI engineer in Ahmedabad. I make agents,
                document search and full-stack AI apps, and I&apos;m open to
                full-time roles and a few freelance builds.
              </p>
              <div className="flex flex-wrap gap-2.5">
                <Button asChild>
                  <Link data-track="Contact CTA Clicked" data-track-from="hero" href="/contact">
                    Get in touch
                  </Link>
                </Button>
                <Button asChild variant="glass">
                  <a data-track="Resume Clicked" data-track-from="hero" href="/kunjshah_cv.pdf" rel="noopener" target="_blank">
                    View resume
                  </a>
                </Button>
              </div>
            </div>
          </div>

          <div className="settle mt-12 pb-4 md:mt-16 md:pb-10" style={{ "--settle": "120ms" } as React.CSSProperties}>
            <HeroReel items={items} />
          </div>
        </div>
      </div>
    </section>
  );
}
