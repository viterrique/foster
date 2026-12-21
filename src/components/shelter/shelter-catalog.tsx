import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ShelterCatalogResults } from "@/components/shelter/shelter-catalog-results";

import { animals } from "@/data/animals";
import { getCatalogAnimals } from "@/lib/animals";

export function ShelterCatalog() {
  const adoptionAnimals = getCatalogAnimals(animals, "adoption");

  return (
    <section
      id="animais-para-adocao"
      aria-labelledby="shelter-catalog-title"
      className="bg-surface py-section"
    >
      <Container>
        <SectionHeading
          headingId="shelter-catalog-title"
          eyebrow="Adoção responsável"
          title="Conheça seu próximo amigo."
          description="Cada animal tem uma história e uma personalidade única. Conheça nossos amigos e descubra quem pode fazer parte da sua família."
          align="center"
        />

        <ShelterCatalogResults animals={adoptionAnimals} />
      </Container>
    </section>
  );
}
