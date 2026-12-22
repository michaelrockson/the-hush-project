import Link from "next/link";
import { landingLinks } from "@/features/landing/landing.links";

type FooterLink = { label: string; href: string };

const footerLinkGroups: { heading: string; links: FooterLink[] }[] = [
  {
    heading: "Hush",
    links: [
      { label: "Search", href: landingLinks.search },
      { label: "Make notes", href: landingLinks.makeNote },
      { label: "History", href: landingLinks.history },
      { label: "Buy me a coffee", href: landingLinks.buyCoffee },
    ],
  },
  {
    heading: "Learn",
    links: [
      { label: "The loop", href: landingLinks.loop },
      { label: "How it helps", href: landingLinks.howItHelps },
      { label: "Why it's free", href: landingLinks.whyItsFree },
    ],
  },
  {
    heading: "Project",
    links: [
      { label: "Case study", href: landingLinks.caseStudy },
      { label: "Design canvas", href: landingLinks.designCanvas },
      { label: "GitHub", href: landingLinks.github },
    ],
  },
  {
    heading: "Small print",
    links: [
      { label: "Privacy", href: landingLinks.privacy },
      { label: "Terms of use", href: landingLinks.terms },
      { label: "Cookies", href: landingLinks.cookies },
    ],
  },
  {
    heading: "Contact",
    links: [
      { label: "Send feedback", href: landingLinks.feedback },
      { label: "Report a problem", href: landingLinks.reportProblem },
      { label: "hello@[your domain]", href: landingLinks.contactEmail },
    ],
  },
];

/** Brand marks aren't in lucide, so their paths live here. 24×24 viewBox. */
const socialLinks = [
  {
    label: "GitHub",
    href: landingLinks.github,
    path: "M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3",
  },
  {
    label: "LinkedIn",
    href: landingLinks.linkedin,
    path: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45Z",
  },
  {
    label: "X",
    href: landingLinks.x,
    path: "M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.63 7.58H.49l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41Z",
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-brand text-brand-foreground">
      <div className="px-6 py-12 lg:px-10">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {footerLinkGroups.map((group) => (
            <nav
              key={group.heading}
              aria-label={group.heading}
              className="space-y-4"
            >
              <h2 className="text-base font-medium">{group.heading}</h2>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-brand-foreground/85 transition-colors hover:text-brand-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-start justify-between gap-6 border-t border-brand-foreground/20 pt-6">
          <div className="space-y-2">
            <p className="text-base font-medium">
              A portfolio project by Michael Rockson Coffie.
            </p>
            <p className="text-sm text-brand-foreground/85">
              © 2026 Hush. Not affiliated with YouTube or Google.
            </p>
          </div>

          <ul className="flex gap-2.5">
            {socialLinks.map((social) => (
              <li key={social.label}>
                <Link
                  href={social.href}
                  aria-label={social.label}
                  className="flex size-8 items-center justify-center rounded-full bg-brand-foreground text-brand transition-opacity hover:opacity-85 focus-visible:ring-3 focus-visible:ring-brand-foreground/40 focus-visible:outline-none"
                >
                  <svg
                    aria-hidden
                    viewBox="0 0 24 24"
                    className="size-3.5 fill-current"
                  >
                    <path d={social.path} />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </footer>
  );
}
