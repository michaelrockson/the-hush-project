import { landingSectionIds } from "@/features/landing/landing.links";
import {
  LandingSection,
  SectionLead,
} from "@/features/landing/utils/components/LandingSection";

export function FounderNoteSection() {
  return (
    <LandingSection id={landingSectionIds.whyItsFree}>
      <div id={landingSectionIds.buyCoffee} className="scroll-mt-16">
        <SectionLead
          lead="A note from the person who made this."
          className="max-w-none"
        >
          I&apos;d open YouTube for one video and look up hours later, having
          watched other people build the things I kept meaning to start. So I
          built the version I wanted: search, answer, notes, done.
        </SectionLead>
        <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
          Hush is free and staying that way. No ads, no ad tracking, no premium
          tier waiting around the corner. We only count basic usage, never what
          you watch, to keep Hush running. If it saves you an evening, a coffee
          keeps it running.
        </p>
        <p className="mt-8 text-sm text-muted-foreground">
          Michael Rockson Coffie
        </p>
      </div>
    </LandingSection>
  );
}
