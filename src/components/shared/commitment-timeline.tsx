import type { CommitmentStep } from "@/data/commitment";
import { cn } from "@/lib/cn";

export type CommitmentTimelineProps = {
  steps: readonly CommitmentStep[];
  className?: string;
};

export function CommitmentTimeline({ steps, className }: CommitmentTimelineProps) {
  return (
    <ol className={cn("grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-8", className)}>
      {steps.map(({ id, title, description }, index) => (
        <li
          key={id}
          className={cn(
            "relative flex items-start gap-5",
            "lg:flex-col lg:items-center lg:text-center",

            "after:absolute after:bg-sage after:content-['']",
            "after:top-7 after:left-7 after:w-0.5",
            "after:h-[calc(100%+2.5rem)]",
            "after:-translate-x-1/2",

            "last:after:hidden",

            "lg:after:top-8 lg:after:left-1/2",
            "lg:after:h-0.5 lg:after:w-[calc(100%+2rem)]",
            "lg:after:translate-x-0 lg:after:-translate-y-1/2",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "relative z-10 flex size-14 shrink-0",
              "items-center justify-center rounded-full",
              "bg-forest font-heading text-h4 text-ivory",
              "lg:size-16",
            )}
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="min-w-0">
            <h3
              className={cn(
                "text-h4 text-balance text-heading",
                "lg:flex lg:min-h-[2lh]",
                "lg:items-center lg:justify-center",
              )}
            >
              {title}
            </h3>

            <p className="mt-3 max-w-reading text-body text-muted">{description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
