import Image from "next/image";
import { cn } from "@/lib/utils";

export const redGridStyle: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
  backgroundSize: "24px 24px",
};

const LOGO_ASPECT_RATIO = 2555 / 730;
const LOGO_HEIGHT = 17;

export function OnRedHushLogo() {
  return (
    <Image
      src="/logo/svg/hush-logo-on-red-small.svg"
      alt="Hush"
      width={Math.round(LOGO_HEIGHT * LOGO_ASPECT_RATIO)}
      height={LOGO_HEIGHT}
      priority
    />
  );
}

type AuthHeadlineProps = {
  className?: string;
};

export function AuthHeadline({ className }: AuthHeadlineProps) {
  return (
    <p
      className={cn(
        "text-4xl leading-[1.05] font-semibold tracking-[-0.045em] text-white lg:text-5xl",
        className,
      )}
    >
      All of YouTube.
      <br />
      None of the{" "}
      <span className="line-through decoration-zinc-950 decoration-5 lg:decoration-6">
        noise
      </span>
      .
    </p>
  );
}

export function AuthTagline({ className }: { className?: string }) {
  return (
    <p className={cn("text-sm text-rose-100", className)}>
      Free. No Shorts. Nothing plays next.
    </p>
  );
}
