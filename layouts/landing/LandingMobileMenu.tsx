"use client";

import Link from "next/link";
import { MenuIcon } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { landingLinks } from "@/features/landing/landing.links";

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

      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>

        <nav aria-label="Mobile" className="flex flex-col px-4">
          {navigationLinks.map((link) => (
            <SheetClose
              key={link.href}
              nativeButton={false}
              render={<Link href={link.href} />}
              className="py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </SheetClose>
          ))}
        </nav>

        <SheetFooter>
          <Link
            href={landingLinks.signIn}
            className={buttonVariants({ variant: "outline" })}
          >
            Sign in
          </Link>
          <Link href={landingLinks.signUp} className={buttonVariants()}>
            Sign up with Google
            <span aria-hidden>›</span>
          </Link>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
