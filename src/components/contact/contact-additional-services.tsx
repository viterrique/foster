import { ChevronDown } from "lucide-react";

import { ContactChannelActions } from "@/components/contact/contact-channel-actions";
import { SectionHeading } from "@/components/ui/section-heading";
import type { AdditionalContactService } from "@/data/contact-services";
import { cn } from "@/lib/cn";

type ContactAdditionalServicesProps = {
  services: readonly AdditionalContactService[];
  hasPrimaryServices: boolean;
};

export function ContactAdditionalServices({
  services,
  hasPrimaryServices,
}: ContactAdditionalServicesProps) {
  if (services.length === 0) {
    return null;
  }

  return (
    <div
      className={cn("mx-auto max-w-4xl", hasPrimaryServices ? "mt-12 lg:mt-16" : "mt-10 lg:mt-12")}
    >
      {hasPrimaryServices && (
        <SectionHeading
          data-back-to-top-avoid
          as="h3"
          headingId="contact-additional-services-title"
          title="Outros atendimentos"
          description="Encontre o assunto mais adequado para conversar com a nossa equipe."
          align="center"
        />
      )}

      <div
        className={cn(
          "divide-y divide-moss/25 border-y border-moss/25",
          hasPrimaryServices && "mt-8 lg:mt-10",
        )}
      >
        {services.map(({ purpose, title, description }) => (
          <details key={purpose} data-back-to-top-avoid className="group">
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
              <span className="min-w-0 text-balance">{title}</span>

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

            <div className="space-y-5 pb-6 md:pr-12">
              <p className="max-w-reading text-body leading-relaxed text-pretty text-muted">
                {description}
              </p>

              <ContactChannelActions purpose={purpose} title={title} variant="accordion" />
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
