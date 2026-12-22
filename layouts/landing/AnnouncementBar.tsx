import Link from "next/link";
import { landingLinks } from "@/features/landing/landing.links";

export function AnnouncementBar() {
  return (
    <div className="flex items-center justify-center gap-3 border-b border-brand/10 bg-brand-subtle px-4 py-2 text-center text-xs text-brand-subtle-foreground">
      <p>
        Hush is free and staying that way. No ads, no ad tracking, no premium
        tier.
      </p>
      <Link
        href={landingLinks.buyCoffee}
        className="hidden shrink-0 rounded-md border border-border bg-background px-3 py-1 text-[0.8125rem] font-medium text-foreground transition-colors hover:bg-muted sm:inline-flex"
      >
        Buy me a coffee
      </Link>
    </div>
  );
}
