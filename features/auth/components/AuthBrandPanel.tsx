import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  AuthHeadline,
  AuthTagline,
  OnRedHushLogo,
  redGridStyle,
} from "@/features/auth/utils/components/AuthBrand";

const sampleNote = {
  channel: "Primer Lab",
  duration: "26:14",
  title: "How attention works",
  points: [
    "Each word starts out knowing only about itself.",
    "Attention weights decide which other words it looks at.",
  ],
};

function SampleNoteCard() {
  return (
    <Card className="w-full max-w-105 bg-white text-zinc-950 shadow-[12px_12px_0_#7A000C] ring-0 [--card-spacing:--spacing(5)]">
      <CardHeader className="gap-3">
        <Badge
          variant="outline"
          className="rounded-md border-red-200 bg-red-50 text-red-700"
        >
          Note
        </Badge>
        <CardTitle className="text-[15px] font-semibold">
          {sampleNote.title}
        </CardTitle>
        <CardAction className="text-xs text-zinc-500 tabular-nums">
          {sampleNote.channel} · {sampleNote.duration}
        </CardAction>
      </CardHeader>
      <CardContent>
        <ul className="space-y-1 text-[13px] text-zinc-700">
          {sampleNote.points.map((point) => (
            <li key={point}>• {point}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export function AuthBrandPanel() {
  return (
    <aside
      style={redGridStyle}
      className="sticky top-0 hidden h-dvh flex-col justify-between overflow-hidden bg-brand p-12 lg:flex"
    >
      <OnRedHushLogo />
      <div className="space-y-8">
        <AuthHeadline />
        <SampleNoteCard />
      </div>
      <AuthTagline />
    </aside>
  );
}
