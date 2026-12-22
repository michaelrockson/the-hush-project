import { cn } from "@/lib/utils";
import { landingSectionIds } from "@/features/landing/landing.links";
import {
  LandingSection,
  SectionLead,
} from "@/features/landing/utils/components/LandingSection";

type RuleLine = { width: string; color: string };

type NoteFormat = {
  label: string;
  wordCount: number;
  caption: string;
  panelClassName: string;
  tagClassName: string;
  ruleLines: RuleLine[];
  showsGrid?: boolean;
};

const noteFormats: NoteFormat[] = [
  {
    label: "Note",
    wordCount: 64,
    caption: "The main points, in a few lines",
    panelClassName: "bg-brand text-white",
    tagClassName: "bg-white",
    ruleLines: [
      { width: "w-full", color: "bg-white" },
      { width: "w-2/3", color: "bg-white/50" },
      { width: "w-3/4", color: "bg-white/50" },
    ],
  },
  {
    label: "Report",
    wordCount: 182,
    caption: "Summary, key points and takeaways",
    panelClassName: "bg-zinc-950 text-white",
    tagClassName: "bg-brand",
    ruleLines: [
      { width: "w-1/3", color: "bg-brand" },
      { width: "w-full", color: "bg-white/80" },
      { width: "w-2/3", color: "bg-brand" },
      { width: "w-full", color: "bg-white/40" },
    ],
  },
  {
    label: "Doc",
    wordCount: 3940,
    caption: "The full transcript, cleaned up",
    panelClassName:
      "bg-zinc-200 text-zinc-950 dark:bg-zinc-800 dark:text-white",
    tagClassName: "bg-brand",
    showsGrid: true,
    ruleLines: [
      { width: "w-full", color: "bg-zinc-900 dark:bg-white" },
      { width: "w-11/12", color: "bg-zinc-500" },
      { width: "w-full", color: "bg-zinc-500" },
      { width: "w-4/5", color: "bg-zinc-500" },
      { width: "w-full", color: "bg-zinc-500" },
      { width: "w-2/3", color: "bg-zinc-500" },
    ],
  },
];

const SAMPLE_VIDEO_TITLE = "Attention, step by step";

const gridBackground: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(to right, rgb(0 0 0 / 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgb(0 0 0 / 0.06) 1px, transparent 1px)",
  backgroundSize: "16px 16px",
};

function NoteFormatCard({ format }: { format: NoteFormat }) {
  return (
    <article>
      <div
        className={cn(
          "flex aspect-8/5 flex-col justify-between p-4",
          format.panelClassName,
        )}
        style={format.showsGrid ? gridBackground : undefined}
      >
        <div className="flex items-start justify-between">
          <span className="flex items-center gap-1.5 text-[0.625rem] font-medium tracking-[0.12em] uppercase">
            <span aria-hidden className={cn("size-1.5", format.tagClassName)} />
            {format.label}
          </span>
          <div
            aria-hidden
            className="flex w-2/5 flex-col items-end gap-1.5 pt-2"
          >
            {format.ruleLines.map((line, index) => (
              <span
                key={index}
                className={cn("h-0.75", line.width, line.color)}
              />
            ))}
          </div>
        </div>

        <p className="text-3xl font-medium tracking-tight">
          {format.wordCount.toLocaleString("en-US")} words
        </p>
      </div>

      <h3 className="mt-3 text-xs font-medium">{format.caption}</h3>
      <p className="mt-2 text-[0.6875rem] text-muted-foreground">
        {SAMPLE_VIDEO_TITLE}
      </p>
    </article>
  );
}

export function BenefitSection() {
  return (
    <LandingSection id={landingSectionIds.howItHelps}>
      <SectionLead lead="Hush keeps the useful part of YouTube.">
        Search for what you need and watch the part that matters. No feed, no
        autoplay, nothing lined up to start the next video. When a video is
        worth keeping, pick a format and Hush writes it up:
      </SectionLead>

      <ul className="mt-12 grid gap-8 sm:grid-cols-3 sm:gap-6">
        {noteFormats.map((format, index) => (
          <li key={format.label} className={cn(index === 1 && "sm:mt-10")}>
            <NoteFormatCard format={format} />
          </li>
        ))}
      </ul>
    </LandingSection>
  );
}
