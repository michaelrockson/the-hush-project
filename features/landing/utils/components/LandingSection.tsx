import Link from "next/link";
import { cn } from "@/lib/utils";

type LandingSectionProps = {
  id?: string;
  /** Drops the default padding so bordered grids can run edge to edge. */
  flush?: boolean;
  className?: string;
  children: React.ReactNode;
};

/** The page's story sections sit to the right of an empty gutter column, separated by a hairline. */
export function LandingSection({
  id,
  flush = false,
  className,
  children,
}: LandingSectionProps) {
  return (
    <section
      id={id}
      className="grid scroll-mt-16 border-b lg:grid-cols-[200px_minmax(0,1fr)]"
    >
      <div aria-hidden className="hidden border-r lg:block" />
      <div
        className={cn("min-w-0", !flush && "px-6 py-20 lg:px-10", className)}
      >
        {children}
      </div>
    </section>
  );
}

type SectionLeadProps = {
  lead: string;
  children?: React.ReactNode;
  className?: string;
};

export function SectionLead({ lead, children, className }: SectionLeadProps) {
  return (
    <h2
      className={cn(
        "max-w-2xl text-2xl leading-snug font-medium tracking-tight text-balance text-foreground sm:text-[1.75rem]",
        className,
      )}
    >
      {lead}{" "}
      {children ? (
        <span className="text-muted-foreground">{children}</span>
      ) : null}
    </h2>
  );
}

export function ChevronLink({
  className,
  children,
  ...props
}: React.ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        "inline-flex items-center gap-1 text-sm font-medium text-foreground underline-offset-4 hover:underline",
        className,
      )}
      {...props}
    >
      {children}
      <span aria-hidden>›</span>
    </Link>
  );
}
