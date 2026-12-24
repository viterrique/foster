import type { CommitmentStep } from "@/data/commitment";
import { cn } from "@/lib/cn";

export type ProcessTimelineProps = {
  steps: readonly CommitmentStep[];
  className?: string;
  headingAs?: "h3" | "h4";
};

export function ProcessTimeline({
  steps,
  className,
  headingAs: Heading = "h3",
}: ProcessTimelineProps) {
  return (
    <ol className={cn("flex flex-col gap-10", className)}>
      {steps.map(({ id, title, description }, index) => (
        <li
          key={id}
          className={cn(
            "relative flex items-start gap-4 sm:gap-5",

            "after:absolute after:bg-sage after:content-['']",
            "after:top-6 after:left-6 after:w-0.5",
            "after:h-[calc(100%+2.5rem)]",
            "after:-translate-x-1/2",

            "sm:after:top-7 sm:after:left-7",

            "last:after:hidden",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "relative z-10 flex size-12 shrink-0",
              "items-center justify-center rounded-full",
              "bg-forest font-heading text-h4 text-ivory",
              "sm:size-14",
            )}
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="min-w-0">
            <Heading className="text-h4 text-heading">{title}</Heading>

            <p className="mt-3 max-w-reading text-body text-muted">{description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
