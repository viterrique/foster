import { AnimalGrid } from "@/components/animals/animal-grid";
import { About } from "@/components/home/about";
import { Hero } from "@/components/home/hero";
import { Mission } from "@/components/home/mission";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { animals } from "@/data/animals";
import { getCatalogAnimals } from "@/lib/animals";

export default function Home() {
  const shepherds = getCatalogAnimals(animals, "sale");

  const shelterAnimals = getCatalogAnimals(animals, "adoption");

  return (
    <main>
      <Hero />
      <About />
      <Mission />

      <section aria-labelledby="shepherds-title" className="py-section">
        <Container>
          <SectionHeading
            headingId="shepherds-title"
            eyebrow="Criação responsável"
            title="Conheça nossos pastores alemães"
            align="center"
          />

          <AnimalGrid animals={shepherds} mobileLayout="horizontal" className="mt-6 md:mt-12" />
        </Container>
      </section>

      <section aria-labelledby="shelter-title" className="bg-sage py-section">
        <Container>
          <SectionHeading
            headingId="shelter-title"
            eyebrow="Acolhimento e adoção"
            title="Amigos à espera de um lar"
            align="center"
          />

          <AnimalGrid
            animals={shelterAnimals}
            mobileLayout="horizontal"
            className="mt-6 md:mt-12"
          />
        </Container>
      </section>
    </main>
  );
}
