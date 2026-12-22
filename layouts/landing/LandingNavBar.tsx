import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { landingLinks, landingSectionIds } from "@/features/landing/landing.links"
import { ColorThemeToggle } from "./ColorThemeToggle"
import { HushLogo } from "./HushLogo"

const navigationLinks = [
  { label: "The loop", href: `#${landingSectionIds.loop}` },
  { label: "How it helps", href: `#${landingSectionIds.howItHelps}` },
  { label: "Why it's free", href: `#${landingSectionIds.whyItsFree}` },
]

export function LandingNavBar() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur supports-backdrop-filter:bg-background/75">
      <div className="flex h-14 items-center gap-8 px-6 lg:px-8">
        <HushLogo />

        <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <ColorThemeToggle />
          <Link
            href={landingLinks.signIn}
            className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "text-xs")}
          >
            Sign in
          </Link>
          <Link
            href={landingLinks.signUp}
            className={cn(buttonVariants({ size: "sm" }), "text-xs")}
          >
            Sign up with Google
            <span aria-hidden>›</span>
          </Link>
        </div>
      </div>
    </header>
  )
}
