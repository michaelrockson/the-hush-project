import { cn } from "@/lib/utils";

type AuthIntroProps = {
  title: string;
  description: string;
  className?: string;
};

export function AuthIntro({ title, description, className }: AuthIntroProps) {
  return (
    <div className={cn("lg:text-center", className)}>
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground lg:mt-2 lg:text-sm">
        {description}
      </p>
    </div>
  );
}
