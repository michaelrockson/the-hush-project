import Link from "next/link";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { landingLinks } from "@/features/landing/landing.links";

const promiseClassName = "underline decoration-brand underline-offset-4";

function QuietSearchForm() {
  return (
    <form
      action={landingLinks.search}
      role="search"
      className="mt-8 hidden w-full max-w-md items-center md:flex gap-2 rounded-lg border bg-background p-1.5 pl-3 shadow-xs"
    >
      <Search aria-hidden className="size-4 shrink-0 text-muted-foreground" />
      <input
        type="search"
        name="q"
        required
        placeholder="What did you come here to learn?"
        aria-label="What did you come here to learn?"
        className="h-8 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
      />
      <button
        type="submit"
        className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        Search quietly
        <span aria-hidden>›</span>
      </button>
    </form>
  );
}

function MobileQuickActions() {
  return (
    <div className="mt-8 grid grid-cols-2 gap-3 md:hidden">
      <Button
        size="lg"
        nativeButton={false}
        render={<Link href={landingLinks.signUp} />}
      >
        Sign up
      </Button>
      <Button
        size="lg"
        variant="outline"
        nativeButton={false}
        render={<Link href={landingLinks.search} />}
      >
        Search quietly
        <span aria-hidden>›</span>
      </Button>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="border-b px-6 pt-24 pb-14 lg:px-8 lg:pt-32">
      <h1 className="text-4xl leading-[1.05] font-medium tracking-tight sm:text-5xl">
        All of YouTube.
        <br />
        None of the{" "}
        <span className="line-through decoration-brand decoration-3px">
          noise
        </span>
        .
      </h1>

      <div className="mt-8 max-w-xl space-y-5 text-base leading-relaxed text-muted-foreground">
        <p>
          Hush gives you a focused place to watch YouTube videos without getting
          pulled into unrelated content. Keep useful videos as notes and spend
          less time watching things you never intended to.
        </p>
        <p className="text-foreground">
          {/* Sign up with your Google account.{" "} */}
          <span className={promiseClassName}>No Shorts.</span>{" "}
          <span className={promiseClassName}>No autoplay.</span>{" "}
          <span className={promiseClassName}>
            Just the videos you came to watch.
          </span>
        </p>
      </div>

      <QuietSearchForm />
      <MobileQuickActions />
    </section>
  );
}
