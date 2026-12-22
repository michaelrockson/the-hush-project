import { ArrowRight, RotateCcw } from "lucide-react";
import { landingSectionIds } from "@/features/landing/landing.links";
import {
  LandingSection,
  SectionLead,
} from "@/features/landing/utils/components/LandingSection";

const loopSteps = [
  { title: "Open YouTube", aside: "“Just for a few minutes.”" },
  { title: "One video becomes six", aside: "Recommendations do the deciding." },
  { title: "Plans slide", aside: "The thing you meant to do waits." },
  { title: "The day's gone", aside: "“Where did the time go?”" },
  { title: "The promise", aside: "“Tomorrow will be different.”" },
  { title: "Repeat", aside: "The same conversation, next night." },
];

function formatStepNumber(position: number): string {
  return String(position).padStart(2, "0");
}

export function ProblemSection() {
  return (
    <LandingSection id={landingSectionIds.loop}>
      <SectionLead lead="It starts with one video.">
        You meant to watch something quick. Then a recommendation, then another,
        and the evening is gone. You don&apos;t even remember most of what you
        watched.
      </SectionLead>

      <ol className="mt-14 overflow-hidden rounded-xl border bg-card text-sm text-card-foreground shadow-xs">
        {loopSteps.map((step, index) => {
          const isLastStep = index === loopSteps.length - 1;
          const StepIcon = isLastStep ? RotateCcw : ArrowRight;

          return (
            <li
              key={step.title}
              className="grid grid-cols-[auto_minmax(0,1fr)_1rem] items-center gap-x-4 border-b px-4 py-3.5 last:border-b-0 sm:grid-cols-[auto_minmax(0,11rem)_minmax(0,1fr)_1rem] sm:gap-x-6"
            >
              <span className="rounded-sm border px-1.5 py-0.5 text-xs text-muted-foreground tabular-nums">
                {formatStepNumber(index + 1)}
              </span>
              <span className="font-medium">{step.title}</span>
              <span className="hidden text-muted-foreground sm:block">
                {step.aside}
              </span>
              <StepIcon aria-hidden className="size-4 text-brand" />
            </li>
          );
        })}
      </ol>
    </LandingSection>
  );
}
