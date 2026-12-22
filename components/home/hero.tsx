import Image from "next/image";
import Link from "next/link";
import { HeroDemo } from "@/components/home/hero-demo";
import { buttonStyles } from "@/components/ui/blocks";
import { site } from "@/lib/site-data";

/**
 * Name, one claim, one paragraph, the actions; beside them, the claim shown
 * happening. All server HTML except the scene.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="grid gap-12 pb-2 lg:grid-cols-12 lg:items-center lg:gap-x-12 scroll-mt-24"
      id="about"
    >
      <div className="flex min-w-0 flex-col gap-6 lg:col-span-5">
        <div className="flex items-center gap-3">
          <Image
            alt=""
            className="pointer-events-none h-12 w-12 rounded-xl border border-border-hairline object-cover object-[54%_26%]"
            draggable={false}
            height={48}
            priority
            sizes="48px"
            src="/images/kunj-portrait.jpg"
            width={48}
          />
          <p className="flex flex-col">
            <span className="text-[1.0625rem] leading-6 font-medium text-text-primary">{site.name}</span>
            <span className="text-body-sm text-text-muted">AI engineer in Ahmedabad</span>
          </p>
        </div>

        <h1
          className="text-[clamp(2rem,1.55rem+1.7vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-text-primary"
          id="hero-title"
        >
          I build AI agents and check what they actually did.
        </h1>

        <p className="max-w-[50ch] text-[1.0625rem] leading-[1.65] text-text-secondary">
          Agents, document search and full-stack AI apps. I&apos;m open to
          full-time AI roles, and I take on{" "}
          <Link className="link-dots text-text-primary" data-track="Freelance Path Clicked" data-track-from="hero" href="/freelance">
            freelance builds
          </Link>
          .
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <Link className={buttonStyles.primary} data-track="Hero Work Clicked" data-track-from="hero" href="#work">
            See my work
          </Link>
          <a className={buttonStyles.secondary} data-track="Resume Clicked" data-track-from="hero" href="/kunjshah_cv.pdf" rel="noopener" target="_blank">
            View resume
          </a>
          <Link className={buttonStyles.link} data-track="Contact CTA Clicked" data-track-from="hero" href="/contact#inquiryForm">
            Get in touch
          </Link>
        </div>
      </div>

      <div className="min-w-0 lg:col-span-7">
        <HeroDemo />
      </div>
    </section>
  );
}
