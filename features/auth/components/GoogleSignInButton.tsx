import { FcGoogle } from "react-icons/fc";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { authLinks } from "@/features/auth/auth.links";

export function GoogleSignInButton({ className }: { className?: string }) {
  return (
    <Button
      variant="outline"
      nativeButton={false}
      render={<a href={authLinks.googleSignIn} />}
      className={cn(
        "h-11 w-full gap-3 text-[15px] lg:h-10 lg:rounded-md lg:text-sm",
        className,
      )}
    >
      <FcGoogle aria-hidden className="size-4.5" />
      Continue with Google
    </Button>
  );
}
