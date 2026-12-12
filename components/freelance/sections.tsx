import Link from "next/link";
import { Reveal } from "@/components/primitives/Reveal";
import { AgentTrace } from "@/components/home/agent-trace";
import { Icon } from "@/components/icon";
import { QuickAnswer } from "@/components/quick-answer";
import { SectionHead } from "@/components/ui/section-head";
import { CheckMark as Check } from "@/components/ui/primitives";
import { buttonStyles } from "@/components/ui/blocks";
import { cn } from "@/lib/cn";
import { servicePages } from "@/lib/service-pages";
import {
  clientFaqs,
  clientProof,
  pilotSteps,
  pricingIncludes,
  pricingTiers,
  services,
  verification,
} from "@/lib/site-data";
import { bookingEnabled, bookingHref } from "@/lib/booking";

/**
 * The freelance offer, as its own page's sections.
 *
 * These five sections lived on the home page until the home page picked
 * one audience (hiring managers). They moved verbatim: the bento of
 * services with the live agent replay, the four-step process, the
 * check-before-you-pay proof set, fixed pricing, and the client FAQ.
 * The inquiry form that ends the page is `ContactBody` with its service
 * catalogue hidden, because the catalogue is the bento above it.
 */

/** The dedicated page for a service, when it has one. */
function servicePageFor(pill: string): string | undefined {
  return servicePages.find((page) => page.pill === pill)?.path;
}

export function FreelanceServices() {
  return (
    <section aria-labelledby="services-title" className="flex flex-col gap-10 scroll-mt-24" id="services">
      <SectionHead
        eyebrow="Services"
        id="services-title"
        title={
          <>
            Five problems I get{" "}
            <span className="display-accent">hired to fix.</span>
          </>
        }
      >
        Each one starts with a situation you might recognise, and ends with
        a shipped system you can open and check.
      </SectionHead>

      {/* Bento: the lead service across the full row with its live
          replay, then the other four two by two. Spans always fill the row. */}
      <div className="grid gap-3 md:grid-cols-12">
        {services.map((service, i) => (
          <Reveal
            className={cn(
              "group relative flex min-w-0 flex-col gap-4 rounded-2xl border border-border-hairline bg-surface-card p-6 md:p-7 transition-colors hover:border-outline-variant",
              i === 0 ? "md:col-span-12 md:p-10 lg:grid lg:grid-cols-2 lg:gap-x-14 lg:items-center" : "md:col-span-6",
            )}
            delay={i * 0.06}
            key={service.title}
          >
            <div className="flex flex-col gap-4 h-full">
              <span className="eyebrow text-text-muted">
                {String(i + 1).padStart(2, "0")} &middot; {service.pill}
              </span>
              <p className="font-body-md text-body-md text-text-muted max-w-[40ch]">
                {service.problem}
              </p>
              <h3
                className={cn(
                  "font-semibold tracking-[-0.025em] text-text-primary text-balance",
                  i === 0 ? "text-[clamp(1.75rem,1.4rem+1.4vw,2.5rem)] leading-[1.05] tracking-[-0.035em]" : "text-[1.25rem] leading-[1.2]",
                )}
              >
                {service.title}
              </h3>
              <p className="font-body-md text-body-md text-text-secondary max-w-[52ch]">
                {service.deliverable}
              </p>
              <p className="mt-auto pt-4 border-t border-border-hairline flex gap-2.5 font-body-sm text-body-sm text-text-primary">
                <span className="mt-[3px] text-signal-ink">
                  <Check />
                </span>
                {service.proof}
              </p>
              {servicePageFor(service.pill) && (
                <Link
                  className="w-fit inline-flex items-center gap-1 font-body-sm text-body-sm font-medium text-text-primary link-dots"
                  data-track="Service Page Clicked"
                  data-track-from="freelance-services"
                  href={servicePageFor(service.pill)!}
                >
                  How I build {service.pill === "RAG" ? "RAG search" : "agents"}
                  <Icon name="arrow_forward" size={14} />
                </Link>
              )}
            </div>
            {i === 0 && <AgentTrace className="mt-8 lg:mt-0" />}
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function FreelanceProcess() {
  return (
    <section aria-labelledby="process-title" className="flex flex-col gap-10 scroll-mt-24" id="process">
      <SectionHead
        eyebrow="Process"
        id="process-title"
        title={
          <>
            From first call to handover in{" "}
            <span className="display-accent">two to four weeks.</span>
          </>
        }
      >
        Four steps, the same on every project, so you always know what
        happens next and what it costs.
      </SectionHead>
      <ol className="grid gap-px overflow-hidden rounded-2xl border border-border-hairline bg-border-hairline md:grid-cols-4">
        {pilotSteps.map((step, i) => (
          <Reveal
            as="li"
            className="flex flex-col gap-3 bg-surface-card p-6"
            delay={i * 0.06}
            key={step.number}
          >
            <span className="flex items-center justify-between eyebrow text-text-muted">
              <span>{step.number}</span>
              <span>{step.meta}</span>
            </span>
            <h3 className="mt-6 text-[1.25rem] font-semibold tracking-[-0.02em] text-text-primary">
              {step.title}
            </h3>
            <p className="font-body-md text-body-md text-text-secondary">{step.body}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

/**
 * The testimonial substitute. Nobody can show a logo wall for private
 * client work, so this section sells the proof that does exist: work
 * a buyer can open, run and check before paying. Each card admits
 * where its evidence stops, which is what makes the set credible.
 */
export function FreelanceProof() {
  return (
    <section aria-labelledby="check-title" className="flex flex-col gap-10 scroll-mt-24" id="check">
      <SectionHead
        eyebrow="Before you pay"
        id="check-title"
        title={
          <>
            Check the work{" "}
            <span className="display-accent">before you pay for any of it.</span>
          </>
        }
      >
        {clientProof.length > 0
          ? "A client says it better than I would. Below their words, the claims you can check yourself: source, tests and review history."
          : "No client logos here: most of that work is private. What is public is the work itself, and every claim below links to the thing that could disprove it."}
      </SectionHead>

      {/* A named client who agreed to be quoted outranks any number of
          self-reported dashboards, so it leads the section. Every card
          carries a link to the shipped work, because a quote nobody can
          trace is just another claim. */}
      {clientProof.length > 0 && (
        <div className={cn("grid gap-3", clientProof.length > 1 && "md:grid-cols-2")}>
          {clientProof.map((proof) => (
            <Reveal
              as="figure"
              className="flex flex-col gap-5 rounded-3xl border border-border-hairline bg-surface-card p-6 md:p-10"
              key={proof.name}
            >
              <blockquote className="font-body-lg text-body-lg leading-relaxed text-text-primary">
                &ldquo;{proof.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-auto flex flex-wrap items-end justify-between gap-3 border-t border-border-hairline pt-4">
                <span className="flex flex-col gap-0.5">
                  <span className="font-body-md text-body-md font-medium text-text-primary">
                    {proof.name}
                  </span>
                  <span className="font-body-sm text-body-sm text-text-muted">{proof.role}</span>
                </span>
                {proof.href && (
                  <a
                    className={buttonStyles.link}
                    data-track="Client Work Clicked"
                    data-track-from={proof.name}
                    href={proof.href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    See the site
                    <Icon name="arrow_outward" size={14} />
                  </a>
                )}
              </figcaption>
            </Reveal>
          ))}
        </div>
      )}

      <div className="grid gap-3 md:grid-cols-3">
        {verification.map((item, i) => (
          <Reveal
            as="div"
            className="flex flex-col gap-4 rounded-2xl border border-border-hairline bg-surface-card p-6 md:p-7"
            delay={i * 0.06}
            key={item.claim}
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-surface-container text-text-secondary">
              <Icon name={item.icon} size={20} />
            </span>
            <h3 className="text-[1.25rem] leading-tight font-semibold tracking-[-0.02em] text-text-primary">
              {item.claim}
            </h3>
            <p className="font-body-md text-body-md text-text-secondary">{item.detail}</p>
            <Link
              className={cn(buttonStyles.link, "mt-auto")}
              data-track="Verification Link Clicked"
              data-track-from={item.claim}
              href={item.href}
            >
              {item.linkLabel}
              <Icon name="arrow_forward" size={14} />
            </Link>
          </Reveal>
        ))}
      </div>

      <div className="flex flex-col gap-4 rounded-2xl border border-border-hairline bg-surface-card px-6 py-5 md:flex-row md:items-center md:justify-between">
        <p className="font-body-md text-body-md text-text-secondary max-w-[62ch]">
          <span className="font-medium text-text-primary">
            Want to talk to someone I&apos;ve worked with?
          </span>{" "}
          {clientProof.length > 0
            ? "Want to hear it from a client directly? Ask on the intro call and I'll connect you."
            : "Ask on the intro call and I'll connect you with a past collaborator, with their permission."}
        </p>
        <Link
          className={cn(buttonStyles.secondary, "shrink-0")}
          data-track="Reference CTA Clicked"
          data-track-from="freelance-check"
          href={bookingHref}
        >
          {bookingEnabled ? "Book the call" : "Ask for a reference"}
        </Link>
      </div>
    </section>
  );
}

export function FreelancePricing() {
  return (
    <section aria-labelledby="pricing-title" className="flex flex-col gap-10 scroll-mt-24" id="pricing">
      <SectionHead
        eyebrow="Pricing"
        id="pricing-title"
        title={
          <>
            You know the price{" "}
            <span className="display-accent">before we start.</span>
          </>
        }
      >
        Starting ranges for a first project, quoted and invoiced in INR.
        You get an exact, fixed quote in writing after the intro call, and
        paying from abroad is a Wise transfer into the INR invoice.
      </SectionHead>

      <QuickAnswer
        source={[
          { label: "/pricing.md", href: "/pricing.md" },
          { label: "/llms.txt", href: "/llms.txt" },
        ]}
      >
        <strong>Fixed-scope AI projects from ₹25,000</strong> (2 to 4 weeks),{" "}
        <strong>₹1,500/hour</strong>, retainers <strong>₹30,000-75,000/month</strong>.
      </QuickAnswer>

      <div className="grid gap-3 md:grid-cols-3">
        {pricingTiers.map((tier) => (
          <div
            className={cn(
              "flex flex-col gap-4 rounded-2xl border p-6 md:p-7",
              tier.featured
                ? "theme-ink bg-surface text-text-primary border-border-hairline"
                : "bg-surface-card border-border-hairline",
            )}
            key={tier.name}
          >
            <span className="flex items-center justify-between gap-2">
              <span className="font-body-md text-body-md font-medium text-text-primary">{tier.name}</span>
              {tier.featured && (
                <span className="eyebrow rounded-full bg-signal px-2 py-0.5 text-[#0d0d0c]">
                  Full build
                </span>
              )}
            </span>
            <span
              className="text-[2rem] leading-none font-semibold tracking-[-0.04em] text-text-primary"
              data-numeric
            >
              {tier.price}
            </span>
            <p className="font-body-md text-body-md text-text-secondary">{tier.body}</p>
            <Link
              className={cn(
                tier.featured ? buttonStyles.primary : buttonStyles.secondary,
                "mt-auto self-start",
              )}
              data-track="Pricing CTA Clicked"
              data-track-from={tier.name}
              href={bookingHref}
            >
              {bookingEnabled ? "Book the intro call" : "Get a fixed quote"}
            </Link>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-t border-border-hairline pt-6">
        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-body-sm text-body-sm text-text-secondary">
          {pricingIncludes.map((line) => (
            <li className="flex items-center gap-1.5" key={line}>
              <span className="text-signal-ink">
                <Check />
              </span>
              {line}
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-1 md:items-end">
          <p className="font-body-sm text-body-sm text-text-muted">
            Reviews and debugging ₹1,500/hour &middot; Retainers ₹30,000–75,000/month
          </p>
          <p className="font-body-sm text-body-sm text-text-muted">
            Every amount in INR &middot; UPI, bank transfer or Wise
          </p>
        </div>
      </div>
    </section>
  );
}

export function FreelanceFaq() {
  return (
    <section aria-labelledby="faq-title" className="grid gap-10 lg:grid-cols-12 scroll-mt-24" id="faq">
      <div className="lg:col-span-4">
        <SectionHead align="start" eyebrow="FAQ" id="faq-title" title="Fair questions.">
          The things clients ask before sending the first message.
        </SectionHead>
      </div>
      <div className="lg:col-span-8 border-t border-border-hairline">
        {clientFaqs.map((faq) => (
          <details className="group border-b border-border-hairline" key={faq.question}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-body-lg text-body-lg font-medium text-text-primary [&::-webkit-details-marker]:hidden">
              {faq.question}
              <span
                aria-hidden="true"
                className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-border-hairline text-text-muted transition-transform duration-300 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="pb-6 pr-12 font-body-md text-body-md text-text-secondary max-w-[64ch]">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
