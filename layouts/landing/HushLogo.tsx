import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { landingLinks } from "@/features/landing/landing.links";

const LOGO_ASPECT_RATIO = 2555 / 730;

type HushLogoProps = {
  height?: number;
  className?: string;
};

export function HushLogo({ height = 18, className }: HushLogoProps) {
  const width = Math.round(height * LOGO_ASPECT_RATIO);

  return (
    <Link
      href={landingLinks.home}
      aria-label="Hush home"
      className={cn("inline-flex shrink-0", className)}
    >
      <Image
        src="/logo/svg/hush-logo.svg"
        alt="Hush"
        width={width}
        height={height}
        className="dark:hidden"
      />
      <Image
        src="/logo/svg/hush-logo-white.svg"
        alt="Hush"
        width={width}
        height={height}
        className="hidden dark:block"
      />
    </Link>
  );
}
