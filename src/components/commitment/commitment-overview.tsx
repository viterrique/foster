import { CommitmentTimeline } from "@/components/shared/commitment-timeline";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { commitmentSectionIds } from "@/config/routes";
import { commitmentSteps } from "@/data/commitment";

export function CommitmentOverview() {
  return (
    <section
      id={commitmentSectionIds.overview}
      aria-labelledby="commitment-overview-title"
      className="bg-background py-section"
    >
      <Container>
        <SectionHeading
          headingId="commitment-overview-title"
          eyebrow="Nosso processo"
          title="Cada etapa importa."
          description="Seja na aquisição de um pastor-alemão ou na adoção de um animal acolhido, seguimos os mesmos princípios de cuidado, respeito e responsabilidade."
          align="center"
        />

        <CommitmentTimeline steps={commitmentSteps} className="mt-12" />
      </Container>
    </section>
  );
}
