import { cn } from "@/lib/utils";

export function SignUpIntro({ className }: { className?: string }) {
  return (
    <div className={cn("lg:text-center", className)}>
      <h1 className="text-2xl font-semibold tracking-tight">
        Create your account
      </h1>
      <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground lg:mt-2 lg:text-sm">
        Free, no ads. Sign in with Google to search and make notes.
      </p>
    </div>
  );
}
