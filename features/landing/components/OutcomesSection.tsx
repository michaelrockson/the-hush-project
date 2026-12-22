import {
  LandingSection,
  SectionLead,
} from "@/features/landing/utils/components/LandingSection";

const outcomes = [
  {
    title: "You decide when to stop.",
    description:
      "The video ends and nothing starts. No countdown, no “up next”.",
  },
  {
    title: "Take what you learned with you.",
    description:
      "Copy the note into your own notes app, instead of keeping a vague memory of the video.",
  },
  {
    title: "Your evening has room again.",
    description:
      "For the thing you keep meaning to start, instead of watching someone else do it.",
  },
  {
    title: "You can still enjoy YouTube.",
    description: "Hush isn't against videos. It's for watching on your terms.",
  },
];

export function OutcomesSection() {
  return (
    <LandingSection>
      <SectionLead lead="What changes.">
        Not overnight, and not by willpower alone. Just fewer evenings that
        disappear.
      </SectionLead>

      <ul className="mt-12 grid border sm:grid-cols-2">
        {outcomes.map((outcome) => (
          <li
            key={outcome.title}
            className="space-y-2 border-b p-6 sm:odd:border-r sm:nth-last-[-n+2]:border-b-0 max-sm:last:border-b-0"
          >
            <h3 className="flex items-center gap-2 text-base font-medium">
              <span aria-hidden className="size-2 shrink-0 bg-brand" />
              {outcome.title}
            </h3>
            <p className="pl-4 text-sm leading-relaxed text-muted-foreground">
              {outcome.description}
            </p>
          </li>
        ))}
      </ul>
    </LandingSection>
  );
}
