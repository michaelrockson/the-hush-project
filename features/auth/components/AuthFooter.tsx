import Link from "next/link";
import { cn } from "@/lib/utils";
import { authLinks } from "@/features/auth/auth.links";

const legalLinkClassName =
  "underline decoration-border underline-offset-4 hover:text-foreground";

type AuthFooterProps = {
  prompt: string;
  linkLabel: string;
  href: string;
  className?: string;
};

export function AuthFooter({
  prompt,
  linkLabel,
  href,
  className,
}: AuthFooterProps) {
  return (
    <footer className={cn("text-center", className)}>
      <p className="text-[15px] text-muted-foreground lg:text-sm">
        {prompt}{" "}
        <Link
          href={href}
          className="font-medium text-foreground underline underline-offset-4"
        >
          {linkLabel}
        </Link>
      </p>
      <p className="mt-4 text-xs text-muted-foreground lg:mt-6">
        By continuing, you agree to our{" "}
        <Link href={authLinks.terms} className={legalLinkClassName}>
          Terms
        </Link>{" "}
        and{" "}
        <Link href={authLinks.privacy} className={legalLinkClassName}>
          Privacy Policy
        </Link>
        .
      </p>
    </footer>
  );
}
