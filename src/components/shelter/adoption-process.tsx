import { ProcessTimeline } from "@/components/shared/process-timeline";
import { ResponsibleReturn } from "@/components/shared/responsible-return";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { adoptionSteps } from "@/data/adoption-process";

export function AdoptionProcess() {
  return (
    <section aria-labelledby="adoption-process-title" className="bg-ivory py-section">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              headingId="adoption-process-title"
              eyebrow="Processo de adoção"
              title="Uma decisão para toda a vida."
              description="Adotar é assumir um compromisso com uma vida que dependerá de você para receber cuidado, proteção e carinho. Por isso, queremos conhecer cada família e ajudá-la a tomar uma decisão consciente e responsável."
            />

            <p className="mt-6 max-w-reading text-body text-muted">
              Cada animal possui uma história, uma personalidade e necessidades próprias. Nosso
              objetivo é encontrar um lar compatível com essas características, respeitando os
              limites do animal e a realidade de quem deseja adotá-lo.
            </p>
          </div>

          <ProcessTimeline steps={adoptionSteps} />
        </div>

        <ResponsibleReturn className="mt-16 lg:mt-20" showAction={false} />
      </Container>
    </section>
  );
}
