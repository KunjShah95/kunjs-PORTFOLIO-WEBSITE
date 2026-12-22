import Link from "next/link";
import { legalDocuments } from "@/lib/legal";
import { indexItems, site } from "@/lib/site-data";

/**
 * Profiles are marked `rel="me"` so search engines and identity checkers can
 * confirm the accounts belong to the person this site is about. The long tail
 * lives on /contact and in the JSON-LD `sameAs`.
 */
const elsewhere: readonly { label: string; href: string; me?: boolean }[] = [
  { label: "GitHub", href: site.links.github, me: true },
  { label: "LinkedIn", href: site.links.linkedin, me: true },
  { label: "X", href: site.links.x, me: true },
  { label: "Instagram", href: site.links.instagram, me: true },
  { label: "Resume", href: "/kunjshah_cv.pdf" },
  { label: "Email", href: `mailto:${site.email}` },
];

const link =
  "flex min-h-11 items-center text-body-sm text-text-secondary transition-colors duration-150 hover:text-text-primary lg:min-h-8";

/** Orientation only: pages own their closing call to action. */
export function SiteFooter() {
  return (
    <footer className="mt-20 md:mt-32">
      <div className="shell-container">
        <div className="grid gap-8 border-t md:gap-12 border-border-hairline pt-12 md:grid-cols-12">
          <p className="max-w-[34ch] text-body-md text-text-secondary md:col-span-5">
            AI engineer in{" "}
            <Link className="link-dots text-text-primary" href="/ai-developer-ahmedabad">
              {site.location}
            </Link>
            . Agents, document search and full-stack AI apps that hold up in
            production.
          </p>
          <nav aria-label="Site index" className="md:col-span-5">
            <ul className="grid grid-cols-2 gap-x-6 min-[360px]:grid-cols-3">
              {indexItems.map((item) => (
                <li key={item.href}>
                  <Link
                    className={link}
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
          <nav aria-label="Profiles and contact" className="md:col-span-2">
            <ul className="grid grid-cols-2 gap-x-6 min-[360px]:grid-cols-3 md:grid-cols-1">
              {elsewhere.map((item) => {
                const external = item.href.startsWith("http");
                return (
                  <li key={item.label}>
                    <a
                      className={link}
                      data-track={`${item.label} Clicked`}
                      data-track-from="footer"
                      href={item.href}
                      rel={external ? `${item.me ? "me " : ""}noopener noreferrer` : undefined}
                      target={external ? "_blank" : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-6 text-body-sm text-text-muted">
          <span>
            &copy; {new Date().getFullYear()} {site.name}
          </span>
          <nav aria-label="Legal and citation">
            <ul className="flex flex-wrap gap-x-2 -mr-2">
              {[{ path: "/cite", label: "Cite" }, ...legalDocuments].map((doc) => (
                <li key={doc.path}>
                  <Link className="inline-flex min-h-11 items-center px-2 transition-colors duration-150 hover:text-text-primary" href={doc.path}>
                    {doc.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* The name, set as wide as the page and cut by its edge. */}
      <div aria-hidden="true" className="mt-6 overflow-hidden select-none">
        <p className="-mb-[0.2em] text-center text-[23.5vw] leading-[0.86] font-medium tracking-[-0.06em] whitespace-nowrap text-text-primary">
          {site.name}
        </p>
      </div>
    </footer>
  );
}
