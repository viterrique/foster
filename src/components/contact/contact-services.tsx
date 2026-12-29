import { ContactAdditionalServices } from "@/components/contact/contact-additional-services";
import { ContactServiceCard } from "@/components/contact/contact-service-card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { contactSectionIds } from "@/config/routes";
import type { AdditionalContactService, ContactService } from "@/data/contact-services";
import { cn } from "@/lib/cn";

type ContactServicesProps = {
  services: readonly ContactService[];
  additionalServices: readonly AdditionalContactService[];
};

export function ContactServices({ services, additionalServices }: ContactServicesProps) {
  const hasPrimaryServices = services.length > 0;
  const hasAdditionalServices = additionalServices.length > 0;

  if (!hasPrimaryServices && !hasAdditionalServices) {
    return null;
  }

  const hasSingleService = services.length === 1;
  const hasTwoServices = services.length === 2;
  const hasThreeServices = services.length === 3;

  return (
    <section
      id={contactSectionIds.services}
      aria-labelledby="contact-services-title"
      className="bg-background py-section-compact"
    >
      <Container>
        <SectionHeading
          data-back-to-top-avoid
          headingId="contact-services-title"
          eyebrow="Atendimentos"
          title="Como podemos ajudar?"
          description="Escolha o assunto que melhor representa o motivo do seu contato."
          align="center"
        />

        {hasPrimaryServices && (
          <ul
            className={cn(
              "mt-10 grid grid-cols-1 gap-x-6 gap-y-5",
              "sm:gap-y-6 md:grid-cols-4",
              "lg:mt-12 lg:grid-cols-6 lg:gap-x-8",
              hasSingleService && "mx-auto max-w-md md:grid-cols-1 lg:grid-cols-1",
              hasTwoServices && "mx-auto max-w-3xl",
            )}
          >
            {services.map((service, index) => (
              <li
                key={service.purpose}
                className={cn(
                  "row-span-5 grid min-w-0 grid-rows-subgrid",
                  !hasSingleService && "md:col-span-2",
                  hasThreeServices && "lg:col-span-2",
                  hasTwoServices && "lg:col-span-3",
                  hasThreeServices &&
                    index === services.length - 1 &&
                    "md:col-start-2 lg:col-start-auto",
                )}
              >
                <ContactServiceCard service={service} />
              </li>
            ))}
          </ul>
        )}

        <ContactAdditionalServices
          services={additionalServices}
          hasPrimaryServices={hasPrimaryServices}
        />
      </Container>
    </section>
  );
}
