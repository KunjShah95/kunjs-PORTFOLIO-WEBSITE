import type { Metadata } from "next";
import Link from "next/link";
import { Atmosphere } from "@/components/atmosphere/atmosphere";
import { scenes } from "@/components/atmosphere/palettes";
import { PageShell } from "@/components/shell/page-shell";
import { Icon } from "@/components/icon";
import { PageIntro, PageSection } from "@/components/ui/page-intro";
import { SubPageFooter } from "@/components/ui/sub-page-footer";
import { CtaBand, StatStrip, buttonStyles } from "@/components/ui/blocks";
import { cn } from "@/lib/cn";
import { hackathons } from "@/lib/site-data";
import { pageMeta } from "@/lib/seo";
import {
  JsonLd,
  pageBreadcrumb,
  webPageJsonLd,
} from "@/components/seo/json-ld";

export const metadata: Metadata = pageMeta({
  path: "/hackathons",
  title: "Hackathons",
  description: "10 hackathons, 4 finals, including a solo finalist spot out of 2000+ teams at Autonomous Hacks 2026, building an autonomous AI system in 48 hours.",
  keywords: ["AI hackathon winner", "Autonomous Hacks 2026", "SIH 2025 finalist", "AI hackathon India"],
});

export default function HackathonsPage() {
  const finals = hackathons.filter((h) => h.placement === "Finalist");
  const years = [...new Set(hackathons.map((h) => h.year))].sort((a, b) => b - a);

  return (
    <PageShell>
      <div className="stack-page">
        <JsonLd data={pageBreadcrumb("Hackathons", "/hackathons")} />
        <JsonLd
          data={webPageJsonLd({
            path: "/hackathons",
            name: "Hackathons",
            description:
              "Ten hackathons and four finals, including a solo finalist spot out of 2000+ teams at Autonomous Hacks 2026.",
          })}
        />
        <PageIntro
          lead="48-hour builds against a deadline. The fastest way I know to find out whether an idea works."
          title="Ten hackathons, four finals."
        />

        <div className="flex flex-col gap-14 md:gap-20">
          <StatStrip
            items={[
              { value: String(hackathons.length), label: "Entered" },
              { value: String(finals.length), label: "Finals" },
              { value: "2,000+", label: "Largest field" },
            ]}
          />

        {/* -------------------------------------------------- highlight: solo win */}
        <section
          aria-labelledby="solo-finalist"
          className="relative isolate flex min-h-[26rem] flex-col items-start gap-5 overflow-hidden rounded-3xl p-5 md:min-h-[30rem] md:p-10"
        >
          <Atmosphere {...scenes.hero} className="-z-10" flute={36} mode="drift" rise={0.36} seed={6} />
          <h2
            className="text-[clamp(2.25rem,1.5rem+3vw,4rem)] leading-[1] font-medium tracking-[-0.04em] text-balance text-text-primary"
            id="solo-finalist"
          >
            Solo finalist, Autonomous Hacks 2026
          </h2>
          <p className="max-w-[54ch] text-body-lg text-text-primary/85">
            Selected out of 2000+ teams in the online round, and from 300+ teams
            in the offline final. Built an autonomous AI system end-to-end in 48
            hours, alone.
          </p>
        </section>
        </div>

        {/* -------------------------------------------------------------- all */}
        {years.map((year) => {
          const rows = hackathons.filter((h) => h.year === year);
          return (
            <PageSection key={year} title={String(year)} meta={`${rows.length} events`}>
              <div className="grid gap-3 md:grid-cols-2">
                {rows.map((h) => {
                  const isFinal = h.placement === "Finalist";
                  return (
                    <div
                      className="p-space-md md:p-6 rounded-2xl bg-surface-card border border-border-hairline flex flex-col gap-2"
                      key={h.title}
                    >
                      <div className="flex items-start justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-2 min-w-0">
                          <div className="min-w-0">
                            <h3 className="font-headline-md text-headline-md text-text-primary">
                              {h.title}
                            </h3>
                            <span className="font-body-sm text-body-sm text-text-muted">
                              {h.event} · Team of {h.team}
                            </span>
                          </div>
                        </div>
                        <span
                          className={cn(
                            "px-2 py-0.5 rounded-lg font-label-badge text-label-badge shrink-0",
                            isFinal
                              ? "bg-accent-emerald/15 text-accent-emerald-ink"
                              : "bg-surface-subtle text-text-secondary",
                          )}
                        >
                          {h.placement}
                        </span>
                      </div>
                      <p className="font-body-sm text-body-sm text-text-secondary leading-relaxed">
                        {h.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </PageSection>
          );
        })}

        <CtaBand
          body="I take weekend prototypes and add the tests, logging and deployment they need to hold up with real users."
          title="Built something at a hackathon that should be a product?"
        >
          <Link className={buttonStyles.primary} href="/projects">
            <Icon name="code_blocks" size={18} />
            View projects
          </Link>
        </CtaBand>

        <SubPageFooter current="/hackathons" />
      </div>
    </PageShell>
  );
}
