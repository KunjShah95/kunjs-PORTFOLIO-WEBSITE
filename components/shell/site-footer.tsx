import Link from "next/link";
import { Signature } from "@/components/shell/signature";
import { LocalClock } from "@/components/ui/local-clock";
import { legalDocuments } from "@/lib/legal";
import { hasPhone, telHref, whatsappHref } from "@/lib/contact-links";
import { indexItems, site } from "@/lib/site-data";

/**
 * Every public profile, each marked `rel="me"` so search engines and identity
 * checkers (Mastodon, IndieAuth, Google's entity resolution) can confirm the
 * accounts belong to the person this site is about. The same list feeds the
 * JSON-LD `sameAs`, so the visible links and the structured data agree.
 *
 * Lattice is linked from every page because it is the other site to be
 * indexed: a sitewide link from here is the cheapest path a crawler has to it.
 */
const social: readonly { label: string; href: string; me?: boolean }[] = [
  { label: "GitHub", href: site.links.github, me: true },
  { label: "GitHub (alt)", href: site.links.githubAlt, me: true },
  { label: "LinkedIn", href: site.links.linkedin, me: true },
  { label: "X", href: site.links.x, me: true },
  { label: "Hugging Face", href: site.links.huggingface, me: true },
  { label: "Peerlist", href: site.links.peerlist, me: true },
  { label: "Medium", href: site.links.medium, me: true },
  { label: "Product Hunt", href: site.links.producthunt, me: true },
  { label: "Lattice", href: site.links.lattice },
  { label: "Resume", href: "/kunjshah_cv.pdf" },
  { label: "Email", href: `mailto:${site.email}` },
  ...(hasPhone
    ? [
        { label: "Call", href: telHref! },
        { label: "WhatsApp", href: whatsappHref! },
      ]
    : []),
];

/**
 * Global footer, mounted once in the root layout. Pages own their closing
 * call to action; the footer only handles orientation: index and socials.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 md:mt-24 pb-24 short-screen:pb-20 lg:pb-0 bg-surface-container-low">
      <div className="shell-container py-12 md:py-16 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4 flex flex-col gap-3">
          <span className="font-headline-md text-headline-md text-text-primary">
            {site.name}
          </span>
          <Signature className="-ml-1 text-text-primary" />
          <p className="font-body-sm text-body-sm text-text-secondary max-w-[32ch]">
            AI engineer in{" "}
            <Link className="link-dots" href="/ai-developer-ahmedabad">
              {site.location}
            </Link>
            . I build agents, document search and
            full-stack AI apps that hold up in production.
          </p>
          <Link
            className="w-fit inline-flex items-center min-h-11 -my-1 py-1 font-body-sm text-body-sm font-medium text-text-primary link-dots link-dots-mid"
            data-track="Contact CTA Clicked"
            data-track-from="footer"
            href="/contact"
          >
            Get in touch
          </Link>
        </div>

        <nav aria-label="Site index" className="hidden md:block md:col-span-5 md:col-start-5">
          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-0 md:gap-y-2">
            {indexItems.map((item) => (
              <li key={item.href}>
                <Link
                  className="inline-flex items-center min-h-11 lg:min-h-0 -mx-1.5 px-1.5 font-body-sm text-body-sm text-text-secondary hover:text-text-primary transition-colors"
                  data-track={item.href === "/contact" ? "Contact CTA Clicked" : undefined}
                  data-track-from="footer-index"
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Profiles and contact" className="md:col-span-3 md:col-start-10">
        <ul className="flex flex-wrap gap-x-5 gap-y-2 md:grid md:grid-cols-2 md:gap-x-6">
          {social.map((link) => (
            <li key={link.label}>
              <a
                className="inline-flex items-center justify-center min-h-11 min-w-11 lg:min-h-0 lg:min-w-0 -mx-1.5 px-1.5 font-body-sm text-body-sm text-text-secondary hover:text-text-primary transition-colors"
                data-track={`${link.label} Clicked`}
                data-track-from="footer"
                href={link.href}
                rel={
                  link.href.startsWith("http")
                    ? `${link.me ? "me " : ""}noopener noreferrer`
                    : undefined
                }
                target={link.href.startsWith("http") ? "_blank" : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        </nav>
      </div>

      <div className="shell-container py-5 border-t border-border-hairline font-body-sm text-body-sm text-text-muted flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span>
            &copy; {year} {site.name}
          </span>
          <nav aria-label="Legal and citation">
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {/* Legal lives here rather than in the index above: these are not
              sections of the portfolio, but they do need to be reachable from
              every page. */}
          <li>
            <Link
              className="inline-flex items-center min-h-11 -mx-1.5 px-1.5 hover:text-text-primary transition-colors"
              href="/cite"
            >
              Cite
            </Link>
          </li>
          {legalDocuments.map((doc) => (
            <li key={doc.path}>
              <Link
                className="inline-flex items-center min-h-11 -mx-1.5 px-1.5 hover:text-text-primary transition-colors"
                href={doc.path}
              >
                {doc.label}
              </Link>
            </li>
          ))}
          </ul>
          </nav>
        </div>
        <LocalClock />
      </div>
    </footer>
  );
}
