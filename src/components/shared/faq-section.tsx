import { ChevronDown } from "lucide-react";

import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";
import type { FAQItem } from "@/types/faq";

export type FAQSectionProps = {
  headingId: string;
  title?: string;
  description?: string;
  items: readonly FAQItem[];
  headingAs?: "h2" | "h3" | "h4";
  className?: string;
};

export function FAQSection({
  headingId,
  title = "Dúvidas frequentes",
  description,
  items,
  headingAs = "h3",
  className,
}: FAQSectionProps) {
  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby={headingId}
      className={cn("mt-12 border-t border-moss/25 pt-12 lg:mt-16 lg:pt-16", className)}
    >
      <SectionHeading
        data-back-to-top-avoid
        as={headingAs}
        headingId={headingId}
        title={title}
        description={description}
        align="center"
      />

      <div className="mx-auto mt-8 max-w-4xl divide-y divide-moss/25 border-y border-moss/25 lg:mt-12">
        {items.map(({ id, question, answer }) => (
          <details key={id} data-back-to-top-avoid className="group">
            <summary
              className={cn(
                "flex min-h-16 cursor-pointer list-none",
                "items-center justify-between gap-4 py-5",
                "font-heading text-lg font-semibold text-forest",
                "transition-colors duration-200 ease-foster",
                "hover:text-saddle-dark",
                "focus-visible:outline-forest",
                "motion-reduce:transition-none",
                "md:text-xl",
                "[&::-webkit-details-marker]:hidden",
              )}
            >
              <span className="min-w-0 text-balance">{question}</span>

              <ChevronDown
                size={22}
                strokeWidth={1.75}
                aria-hidden="true"
                className={cn(
                  "shrink-0 text-saddle-dark",
                  "transition-transform duration-200 ease-foster",
                  "group-open:rotate-180",
                  "motion-reduce:transition-none",
                )}
              />
            </summary>

            <div className="pb-6 md:pr-12">
              <p className="max-w-reading text-body leading-relaxed text-muted">{answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
