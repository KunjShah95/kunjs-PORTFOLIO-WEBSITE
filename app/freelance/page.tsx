import type { Metadata } from "next";
import { PageShell } from "@/components/shell/page-shell";
import { ContactBody } from "@/components/contact/contact-body";
import { PageIntro } from "@/components/ui/page-intro";
import { SubPageFooter } from "@/components/ui/sub-page-footer";
import {
  FreelanceFaq,
  FreelancePricing,
  FreelanceProcess,
  FreelanceProof,
  FreelanceServices,
} from "@/components/freelance/sections";
import { JsonLd, faqPageJsonLd, pageBreadcrumb } from "@/components/seo/json-ld";
import { pageMeta } from "@/lib/seo";
import { ORIGIN } from "@/lib/routes";
import { clientFaqs, systemCounts } from "@/lib/site-data";

/**
 * The freelance offer, on its own page.
 *
 * The home page speaks to hiring managers first; everything a founder
 * needs to buy a fixed-scope build — services, process, pricing, the
 * check-before-you-pay proof set, client FAQs and the inquiry form —
 * lives here, with its own share card. Both audiences get one clean
 * path instead of sharing a page that talked to both at once.
 */
export const metadata: Metadata = pageMeta({
  path: "/freelance",
  title: "Freelance AI Builds",
  description:
    "Fixed-scope AI builds by Kunj Shah: agents, document search and full-stack AI apps shipped in 2–4 weeks, fixed price in writing.",
  keywords: [
    "freelance AI engineer India",
    "hire AI agent developer",
    "freelance AI developer Ahmedabad",
    "fixed price AI build",
    "AI consultant India",
  ],
  ogTitle: "Freelance AI builds, fixed price in writing",
  ogDescription: `Agents, document search and full-stack AI apps shipped in two to four weeks — ${systemCounts.shipped} systems already shipped to users, each with the tests that prove it works.`,
  image: {
    url: `${ORIGIN}/freelance/opengraph-image`,
    width: 1200,
    height: 630,
    alt: "Freelance AI builds by Kunj Shah: fixed price, shipped in two to four weeks",
  },
});

export default function FreelancePage() {
  return (
    <PageShell>
      <div className="stack-page">
        <JsonLd data={pageBreadcrumb("Freelance", "/freelance")} />
        <JsonLd data={faqPageJsonLd([...clientFaqs])} />
        <PageIntro
          eyebrow="Freelance"
          title="AI builds, fixed price, in writing."
          lead="Agents, document search and full-stack AI apps for founders and small teams — scoped on a free 15-minute call, quoted exactly, and shipped in two to four weeks with the tests that prove they work."
        />

        <FreelanceServices />
        <FreelanceProcess />
        <FreelanceProof />
        <FreelancePricing />
        <FreelanceFaq />

        {/* The inquiry form, with its service catalogue hidden: the
            services bento above already is the catalogue. */}
        <ContactBody showServices={false} />

        <SubPageFooter current="/freelance" />
      </div>
    </PageShell>
  );
}
