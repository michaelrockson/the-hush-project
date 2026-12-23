import Link from "next/link";
import { cn } from "@/lib/utils";
import { authLinks } from "@/features/auth/auth.links";

const legalLinkClassName =
  "underline decoration-border underline-offset-4 hover:text-foreground";

export function SignUpFooter({ className }: { className?: string }) {
  return (
    <footer className={cn("text-center", className)}>
      <p className="text-[15px] text-muted-foreground lg:text-sm">
        Already have an account?{" "}
        <Link
          href={authLinks.signIn}
          className="font-medium text-foreground underline underline-offset-4"
        >
          Sign in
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
