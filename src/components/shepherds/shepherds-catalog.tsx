import { PawPrint } from "lucide-react";

import { AnimalGrid } from "@/components/animals/animal-grid";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { SectionHeading } from "@/components/ui/section-heading";
import { animals } from "@/data/animals";
import { getCatalogAnimals } from "@/lib/animals";

export function ShepherdsCatalog() {
  const shepherds = getCatalogAnimals(animals, "sale");

  return (
    <section
      id="nossos-pastores"
      aria-labelledby="shepherds-catalog-title"
      className="bg-surface py-section"
    >
      <Container>
        <SectionHeading
          headingId="shepherds-catalog-title"
          eyebrow="Nossos pastores"
          title="Encontre seu futuro companheiro."
          description="Conheça nossos pastores-alemães, suas personalidades e características. Cada encontro começa com uma escolha consciente e um compromisso para toda a vida."
          align="center"
        />

        <AnimalGrid
          animals={shepherds}
          centerLastRow
          className="mt-12"
          emptyState={
            <EmptyState
              icon={PawPrint}
              title="Nenhum pastor disponível no momento."
              description="Estamos respeitando o tempo e as necessidades de cada cão. Volte em breve para conhecer os próximos pastores do Foster."
              className="bg-ivory"
            />
          }
        />
      </Container>
    </section>
  );
}
