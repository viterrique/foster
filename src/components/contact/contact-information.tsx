import { CalendarDays, Clock3, MapPin, MapPinned, type LucideIcon } from "lucide-react";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { contactSectionIds } from "@/config/routes";
import { contactInformationContent } from "@/data/contact-information";
import { contactInformation } from "@/lib/contact-information";
import { cn } from "@/lib/cn";

import type { ReactNode } from "react";

type ContactInformationItem = {
  id: string;
  title: string;
  icon: LucideIcon;
  content: ReactNode;
};

export function ContactInformation() {
  const content = contactInformationContent;

  const { businessHours, location, serviceArea, visits } = contactInformation;

  const items = [
    {
      id: "business-hours",
      title: content.businessHours.title,
      icon: Clock3,

      content: (
        <>
          {businessHours ? (
            <ul className="space-y-2">
              {businessHours.map(({ days, hours }) => (
                <li key={`${days}-${hours}`}>
                  <span className="font-medium text-forest">{days}</span>

                  <span className="block">{hours}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p>{content.businessHours.preparing}</p>
          )}

          {businessHours && <p>{content.businessHours.additionalInformation}</p>}
        </>
      ),
    },

    {
      id: "location",
      title: content.location.title,
      icon: MapPin,

      content: (
        <>
          <p>{location ?? content.location.preparing}</p>

          <p>{content.location.additionalInformation}</p>
        </>
      ),
    },

    {
      id: "service-area",
      title: content.serviceArea.title,
      icon: MapPinned,

      content: (
        <>
          <p>{serviceArea ?? content.serviceArea.preparing}</p>

          <p>{content.serviceArea.additionalInformation}</p>
        </>
      ),
    },

    {
      id: "visits",
      title: content.visits.title,
      icon: CalendarDays,

      content: (
        <>
          <p>{visits.message}</p>

          {(visits.status === "preparing" || visits.status === "available") && (
            <p>{content.visits.additionalInformation}</p>
          )}
        </>
      ),
    },
  ] satisfies readonly ContactInformationItem[];

  return (
    <section
      id={contactSectionIds.information}
      aria-labelledby="contact-information-title"
      className="bg-ivory py-section-compact"
    >
      <Container>
        <SectionHeading
          data-back-to-top-avoid
          headingId="contact-information-title"
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
          align="center"
        />

        <dl
          className={cn(
            "mx-auto mt-10 grid max-w-5xl grid-cols-1",
            "gap-x-12 gap-y-6",
            "md:grid-cols-2 md:gap-y-8",
            "lg:mt-12 lg:gap-x-16",
          )}
        >
          {items.map(({ id, title, icon: Icon, content }) => (
            <div
              key={id}
              data-back-to-top-avoid
              className={cn(
                "grid min-w-0 grid-cols-[auto_1fr]",
                "content-start gap-x-4 gap-y-3",
                "border-t border-moss/25 pt-6",
                "md:pt-8",
              )}
            >
              <dt className="col-span-2 flex items-center gap-4">
                <Icon
                  size={28}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="shrink-0 text-forest"
                />

                <span className="text-h4 text-balance text-forest">{title}</span>
              </dt>

              <dd
                className={cn(
                  "col-span-2 space-y-3",
                  "text-body leading-relaxed",
                  "text-pretty text-muted",
                  "sm:pl-11",
                )}
              >
                {content}
              </dd>
            </div>
          ))}
        </dl>

        <p
          data-back-to-top-avoid
          className={cn(
            "mx-auto mt-8 max-w-reading",
            "text-center text-small leading-relaxed",
            "text-balance text-forest",
            "lg:mt-10",
          )}
        >
          {content.serviceArea.returnCommitment}
        </p>
      </Container>
    </section>
  );
}
