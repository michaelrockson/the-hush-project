import Link from "next/link";
import { landingLinks } from "@/features/landing/landing.links";
import { HushLogo } from "./HushLogo";

const footerLinkGroups = [
  {
    heading: "Hush",
    links: [
      { label: "Search", href: landingLinks.search },
      { label: "Make notes", href: landingLinks.makeNote },
      { label: "Buy me a coffee", href: landingLinks.buyCoffee },
    ],
  },
  {
    heading: "Small print",
    links: [
      { label: "Privacy", href: landingLinks.privacy },
      { label: "Terms", href: landingLinks.terms },
      { label: "Contact", href: landingLinks.contact },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer>
      <div className="flex flex-wrap gap-x-20 gap-y-10 px-6 py-12 lg:px-8">
        <div className="space-y-3">
          <HushLogo />
          <p className="text-[0.6875rem] leading-relaxed text-muted-foreground">
            Watch what you came for.
            <br />
            Then get back to your evening.
          </p>
        </div>

        {footerLinkGroups.map((group) => (
          <nav
            key={group.heading}
            aria-label={group.heading}
            className="space-y-3"
          >
            <h2 className="text-[0.6875rem] font-medium">{group.heading}</h2>
            <ul className="space-y-2">
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[0.6875rem] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="flex flex-wrap justify-between gap-2 border-t px-6 py-4 text-[0.625rem] text-muted-foreground lg:px-8">
        <p>© 2026 Hush · Not affiliated with YouTube or Google.</p>
        <p>Made quietly.</p>
      </div>
    </footer>
  );
}
