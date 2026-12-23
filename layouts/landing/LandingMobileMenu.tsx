"use client";

import Link from "next/link";
import { MenuIcon, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { landingLinks } from "@/features/landing/landing.links";
import { ColorThemeToggle } from "./ColorThemeToggle";
import { HushLogo } from "./HushLogo";

type LandingMobileMenuProps = {
  navigationLinks: { label: string; href: string }[];
};

export function LandingMobileMenu({ navigationLinks }: LandingMobileMenuProps) {
  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label="Open menu"
            className="md:hidden"
          />
        }
      >
        <MenuIcon aria-hidden />
      </SheetTrigger>

      <SheetContent
        side="top"
        showCloseButton={false}
        className="gap-0 bg-background pb-6 md:hidden"
      >
        <SheetTitle className="sr-only">Menu</SheetTitle>

        <div className="flex h-14 items-center justify-between px-6">
          <HushLogo />
          <div className="flex items-center gap-1">
            <ColorThemeToggle />
            <SheetClose
              render={
                <Button variant="ghost" size="icon" aria-label="Close menu" />
              }
            >
              <XIcon aria-hidden />
            </SheetClose>
          </div>
        </div>

        <nav aria-label="Mobile" className="mt-4 flex flex-col px-6">
          {navigationLinks.map((link) => (
            <SheetClose
              key={link.href}
              nativeButton={false}
              render={<Link href={link.href} />}
              className="border-b py-5 text-2xl font-medium tracking-tight transition-colors hover:text-muted-foreground"
            >
              {link.label}
            </SheetClose>
          ))}
        </nav>

        <div className="mt-8 flex flex-col gap-3 px-6">
          <Button
            size="lg"
            nativeButton={false}
            render={<Link href={landingLinks.signUp} />}
            className="h-12 text-base"
          >
            Sign up with Google
            <span aria-hidden>›</span>
          </Button>
          <Button
            size="lg"
            variant="outline"
            nativeButton={false}
            render={<Link href={landingLinks.signIn} />}
            className="h-12 text-base"
          >
            Sign in
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
