import Link from "next/link";
import {
  landingLinks,
  landingSectionIds,
} from "@/features/landing/landing.links";
import {
  LandingSection,
  SectionLead,
} from "@/features/landing/utils/components/LandingSection";

function CoffeeCard() {
  return (
    <aside
      id={landingSectionIds.buyCoffee}
      className="scroll-mt-16 border bg-background"
    >
      <div
        aria-hidden
        className="flex aspect-2/1 items-center justify-center bg-brand text-white"
      >
        <svg
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth={4}
          strokeLinecap="square"
          className="w-14"
        >
          <path d="M24 8v6M34 8v6" />
          <path d="M12 24h34v12a14 14 0 0 1-14 14h-6a14 14 0 0 1-14-14V24Z" />
          <path d="M46 28h4a6 6 0 0 1 0 12h-5" />
          <path d="M10 58h40" />
        </svg>
      </div>
      <div className="space-y-2 p-5">
        <h3 className="text-base font-medium">Buy me a coffee.</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Pays for search and note-making. Keeps Hush free and quiet for
          everyone.
        </p>
        <Link
          href={landingLinks.buyCoffee}
          className="mt-4 flex h-9 items-center justify-center gap-1.5 rounded-md bg-brand text-sm font-medium text-brand-foreground transition-colors hover:bg-brand/90 focus-visible:ring-3 focus-visible:ring-brand/30 focus-visible:outline-none"
        >
          Buy a coffee
          <span aria-hidden>›</span>
        </Link>
      </div>
    </aside>
  );
}

export function FounderNoteSection() {
  return (
    <LandingSection id={landingSectionIds.whyItsFree}>
      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <div>
          <SectionLead lead="A note from the person who made this.">
            I&apos;d open YouTube for one video and look up hours later, having
            watched other people build the things I kept meaning to start. So I
            built the version I wanted: search, answer, notes, done.
          </SectionLead>
          <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Hush is free and staying that way. No ads, no ad tracking, no
            premium tier waiting around the corner. We only count basic usage,
            never what you watch, to keep Hush running. If it saves you an
            evening, a coffee keeps it running.
          </p>
          <p className="mt-8 text-sm text-muted-foreground">
            Michael Rockson Coffie
          </p>
        </div>

        <CoffeeCard />
      </div>
    </LandingSection>
  );
}
