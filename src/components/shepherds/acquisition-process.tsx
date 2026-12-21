import { ProcessTimeline } from "@/components/shared/process-timeline";
import { ResponsibleReturn } from "@/components/shared/responsible-return";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { acquisitionSteps } from "@/data/acquisition-process";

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

          <ProcessTimeline steps={acquisitionSteps} />
        </div>

        <ResponsibleReturn className="mt-16 lg:mt-20" showAction={false} />
      </Container>
    </section>
  );
}
