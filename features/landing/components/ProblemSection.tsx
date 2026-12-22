import { ArrowRight, RotateCcw } from "lucide-react";
import { landingSectionIds } from "@/features/landing/landing.links";
import {
  LandingSection,
  SectionLead,
} from "@/features/landing/utils/components/LandingSection";

const loopSteps = [
  { title: "You open YouTube", aside: "“Just for a few minutes.”" },
  {
    title: "You watch one more video",
    aside: "“This one looks interesting too.”",
  },
  {
    title: "You lose track of time",
    aside: "“Wait, how long have I been here.”",
  },
  { title: "You put off your plans", aside: "“I'll get to it in a minute.”" },
  {
    title: "Your day's gone",
    aside: "“I didn't even mean to spend this long.”",
  },
  { title: "You do it again", aside: "“Tomorrow, I'll be more productive.”" },
];

function formatStepNumber(position: number): string {
  return String(position).padStart(2, "0");
}

export function ProblemSection() {
  return (
    <LandingSection id={landingSectionIds.loop}>
      <SectionLead lead="Where did your time go?">
        You came to watch one video. You found what you needed. Then one video
        led to another, and before long, your time was gone. You barely remember
        what you watched by the end.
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
