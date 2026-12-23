import Link from "next/link";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { authLinks } from "@/features/auth/auth.links";
import {
  AuthHeadline,
  AuthTagline,
  OnRedHushLogo,
  redGridStyle,
} from "@/features/auth/utils/components/AuthBrand";

export function AuthMobileHeader() {
  return (
    <header
      style={redGridStyle}
      className="flex min-h-62.5 flex-col bg-brand px-6 pt-5 pb-12 lg:hidden"
    >
      <div className="flex items-center justify-between">
        <OnRedHushLogo />
        <Button
          variant="ghost"
          size="icon"
          nativeButton={false}
          render={
            <Link href={authLinks.home} aria-label="Close and go back home" />
          }
          className="rounded-md bg-white/15 text-white hover:bg-white/25 hover:text-white focus-visible:ring-white/50 dark:hover:bg-white/25"
        >
          <X aria-hidden />
        </Button>
      </div>
      <div className="mt-auto pt-10">
        <AuthHeadline />
        <AuthTagline className="mt-4 text-[13px]" />
      </div>
    </header>
  );
}
