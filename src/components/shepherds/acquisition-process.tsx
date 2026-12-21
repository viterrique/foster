import { ResponsibleReturn } from "@/components/shared/responsible-return";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { acquisitionSteps } from "@/data/acquisition-process";
import { cn } from "@/lib/cn";

export function AcquisitionProcess() {
  return (
    <section aria-labelledby="acquisition-process-title" className="bg-ivory py-section">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              headingId="acquisition-process-title"
              eyebrow="Aquisição responsável"
              title="Uma decisão para toda a vida."
              description="Receber um pastor-alemão em casa é assumir um compromisso de cuidado, convivência e dedicação. Por isso, acompanhamos cada etapa da aquisição, respeitando as necessidades do cão e a realidade de sua futura família."
            />

            <p className="mt-6 max-w-reading text-body text-muted">
              Cada cão possui sua própria personalidade. Nosso objetivo é ajudar você a encontrar um
              companheiro compatível com sua rotina, suas expectativas e sua capacidade de oferecer
              os cuidados necessários.
            </p>
          </div>

          <ol className="flex flex-col gap-10">
            {acquisitionSteps.map(({ id, title, description }, index) => (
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
                  <h3 className="text-h4 text-heading">{title}</h3>

                  <p className="mt-3 max-w-reading text-body text-muted">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <ResponsibleReturn className="mt-16 lg:mt-20" showAction={false} />
      </Container>
    </section>
  );
}
