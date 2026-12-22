import Link from "next/link";
import { ChevronRight } from "lucide-react";
import {
  buildSearchHref,
  landingSectionIds,
} from "@/features/landing/landing.links";
import {
  ChevronLink,
  LandingSection,
  SectionLead,
} from "@/features/landing/utils/components/LandingSection";

const SAMPLE_QUERY = "attention transformers";

const matchBadges = {
  best: {
    label: "Best match",
    className: "bg-brand-subtle text-brand-subtle-foreground",
  },
  related: { label: "Same topic", className: "bg-muted text-muted-foreground" },
};

const sampleResults: {
  title: string;
  match: keyof typeof matchBadges;
  channel: string;
  duration: string;
}[] = [
  {
    title: "Attention, step by step a visual explanation",
    match: "best",
    channel: "Primer Lab",
    duration: "26:14",
  },
  {
    title: "Why queries, keys and values?",
    match: "best",
    channel: "Mira Okafor",
    duration: "12:08",
  },
  {
    title: "Lecture 9: Attention and transformers",
    match: "related",
    channel: "Open Course Archive",
    duration: "1:18:22",
  },
  {
    title: "I built a tiny transformer in 200 lines",
    match: "related",
    channel: "Small Models Club",
    duration: "19:47",
  },
];

const excludedFeedItems = [
  "Shorts",
  "autoplay",
  "up next",
  "trending",
  "comments",
];

export function PreviewSection() {
  return (
    <LandingSection id={landingSectionIds.searchPreview}>
      <SectionLead lead="What a search looks like here." className="max-w-3xl">
        The videos that answer you, a few more on the same topic, and
        that&apos;s it.
      </SectionLead>
      <ChevronLink href={buildSearchHref(SAMPLE_QUERY)} className="mt-6">
        Try a search
      </ChevronLink>

      <ul className="mt-10 border-y text-xs">
        {sampleResults.map((result) => (
          <li key={result.title} className="border-b last:border-b-0">
            <Link
              href={buildSearchHref(result.title)}
              className="grid grid-cols-[minmax(0,1fr)_auto_1rem] items-center gap-x-6 py-3.5 transition-colors hover:bg-muted/50 md:grid-cols-[minmax(0,1fr)_6rem_minmax(0,9rem)_4rem_1rem]"
            >
              <span className="truncate">{result.title}</span>
              <span
                className={`w-fit rounded-xs px-1.5 py-0.5 text-[0.625rem] font-medium ${matchBadges[result.match].className}`}
              >
                {matchBadges[result.match].label}
              </span>
              <span className="hidden truncate text-muted-foreground md:block">
                {result.channel}
              </span>
              <span className="hidden text-muted-foreground tabular-nums md:block">
                {result.duration}
              </span>
              <ChevronRight
                aria-hidden
                className="size-3.5 text-muted-foreground"
              />
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-[0.6875rem] text-muted-foreground">
        Not here:{" "}
        <span className="line-through decoration-brand">
          {excludedFeedItems.join(", ")}
        </span>
        .
      </p>
    </LandingSection>
  );
}
