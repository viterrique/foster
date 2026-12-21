import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { breedOverviewItems } from "@/data/breed-overview";

export function BreedOverview() {
  return (
    <section
      id="sobre-a-raca"
      aria-labelledby="breed-overview-title"
      className="bg-sage py-section"
    >
      <Container>
        <SectionHeading
          headingId="breed-overview-title"
          eyebrow="Sobre a raça"
          title="Inteligência, vínculo e dedicação."
          description="Conhecer o pastor-alemão é também compreender suas necessidades. Cada cão tem sua própria personalidade e precisa de uma família preparada para acompanhá-lo em todas as fases da vida."
          align="center"
        />

        <ul className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {breedOverviewItems.map(
            ({ id, title, description, icon: Icon }) => (
              <li
                key={id}
                className="flex items-start gap-4 md:flex-col md:items-center md:text-center"
              >
                <Icon
                  size={40}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="shrink-0 text-forest"
                />

                <div>
                  <h3 className="text-h4 text-heading lg:min-h-[2lh]">
                    {title}
                  </h3>

                  <p className="mt-3 text-body text-charcoal">
                    {description}
                  </p>
                </div>
              </li>
            ),
          )}
        </ul>
      </Container>
    </section>
  );
}