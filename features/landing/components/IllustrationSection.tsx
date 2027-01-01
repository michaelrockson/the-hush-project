import Image from "next/image";
import { landingLinks } from "@/features/landing/landing.links";
import { ChevronLink } from "@/features/landing/utils/components/LandingSection";

const tiles = [
  {
    title: "Find what you came for.",
    description:
      "Results match what you searched for, not what keeps you watching.",
    linkLabel: "Search quietly",
    href: landingLinks.search,
    illustrationSrc: "/illustrations/svg/tile-search.svg",
  },
  {
    title: "Go deeper, not sideways.",
    description:
      "A few more good videos on the same topic. Nothing about things you never searched for.",
    linkLabel: "See related",
    href: landingLinks.seeRelated,
    illustrationSrc: "/illustrations/svg/tile-related.svg",
  },
  {
    title: "Keep it. Close the tab.",
    description:
      "Turn a video into a note, a report or a doc you can use. Copy it, close the tab.",
    linkLabel: "Make a note",
    href: landingLinks.makeNote,
    illustrationSrc: "/illustrations/svg/tile-note.svg",
  },
  {
    title: "Buy me a coffee.",
    description:
      "Pays for search and note-making. Keeps Hush free and quiet for everyone.",
    linkLabel: "Buy a coffee",
    href: landingLinks.buyCoffee,
    illustrationSrc: "/illustrations/svg/tile-coffee.svg",
  },
];

export function IllustrationSection() {
  return (
    <section aria-label="What Hush does" className="border-b">
      <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map(
          ({ title, description, linkLabel, href, illustrationSrc }) => (
            <li
              key={title}
              className="flex flex-col border-b last:border-b-0 sm:odd:border-r lg:border-r lg:border-b-0 lg:last:border-r-0"
            >
              <Image
                src={illustrationSrc}
                alt=""
                width={300}
                height={260}
                loading="eager"
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full"
              />
              <div className="flex flex-1 flex-col gap-2 px-6 pt-6 pb-8">
                <h3 className="text-base font-medium">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
                <ChevronLink href={href} className="mt-auto pt-8">
                  {linkLabel}
                </ChevronLink>
              </div>
            </li>
          ),
        )}
      </ul>
    </section>
  );
}
