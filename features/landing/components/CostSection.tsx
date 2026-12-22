import {
  landingLinks,
  landingSectionIds,
} from "@/features/landing/landing.links";
import {
  ChevronLink,
  LandingSection,
  SectionLead,
} from "@/features/landing/utils/components/LandingSection";

const costs = [
  {
    title: "Your evenings.",
    description:
      "It's rarely work time that goes. It's the free time you meant to keep for yourself.",
  },
  {
    title: "Your plans.",
    description:
      "All the things you said you'd start, pushed back one more night.",
  },
  {
    title: "Your word to yourself.",
    description:
      "You're tired of having the same conversation with yourself every night.",
  },
];

export function CostSection() {
  return (
    <LandingSection flush>
      <div className="px-6 py-20 lg:px-10">
        <SectionLead lead="It's not the watching. It's what gets pushed aside.">
          The course you meant to start. The project, the run, the book, the
          people. Hours go to watching others build and explore while your own
          plans wait.
        </SectionLead>
        <div className="mt-6 flex gap-5">
          <ChevronLink href={`#${landingSectionIds.howItHelps}`}>
            How Hush helps
          </ChevronLink>
          <ChevronLink href={landingLinks.search}>Search quietly</ChevronLink>
        </div>
      </div>

      <ul className="grid border-t md:grid-cols-3">
        {costs.map((cost) => (
          <li
            key={cost.title}
            className="space-y-2 border-b px-6 py-8 last:border-b-0 md:border-r md:border-b-0 md:last:border-r-0 lg:px-10"
          >
            <h3 className="text-base font-medium">{cost.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {cost.description}
            </p>
          </li>
        ))}
      </ul>
    </LandingSection>
  );
}
