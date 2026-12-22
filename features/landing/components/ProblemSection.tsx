import Image from "next/image";
import { ArrowRight, RotateCw } from "lucide-react";
import { landingSectionIds } from "@/features/landing/landing.links";
import {
  LandingSection,
  SectionLead,
} from "@/features/landing/utils/components/LandingSection";

const loopSteps = [
  { title: "Open YouTube", aside: "“Just for a few minutes.”" },
  { title: "One video becomes six", aside: "Recommendations do the deciding." },
  { title: "Plans slide", aside: "The thing you meant to do waits." },
  { title: "The evening's gone", aside: "“Where did the time go?”" },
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

      <div className="mt-14 grid items-center gap-10 xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <Image
          src="/illustrations/svg/fig-loop.svg"
          alt="The words “one more”, struck through, above a line that loops back"
          width={300}
          height={190}
          sizes="(min-width: 1280px) 25vw, 100vw"
          className="h-auto w-full"
        />

        <ol className="text-xs">
          {loopSteps.map((step, index) => {
            const isLastStep = index === loopSteps.length - 1;
            const StepIcon = isLastStep ? RotateCw : ArrowRight;

            return (
              <li
                key={step.title}
                className="grid grid-cols-[2rem_minmax(0,1fr)_1rem] items-center gap-x-4 border-b py-3 last:border-b-0 sm:grid-cols-[2rem_minmax(0,9rem)_minmax(0,1fr)_1rem]"
              >
                <span className="text-muted-foreground tabular-nums">
                  {formatStepNumber(index + 1)}
                </span>
                <span className="font-medium">{step.title}</span>
                <span className="hidden text-muted-foreground sm:block">
                  {step.aside}
                </span>
                <StepIcon aria-hidden className="size-3.5 text-brand" />
              </li>
            );
          })}
        </ol>
      </div>
    </LandingSection>
  );
}
