import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AnimalProfile } from "@/components/animals/animal-profile";
import { AnimalInterest } from "@/components/animals/animal-interest";
import { routes } from "@/config/routes";
import { animals } from "@/data/animals";
import { getCatalogAnimals, getPublicAnimalBySlug } from "@/lib/animals";

export function generateStaticParams() {
  const adoptionAnimals = getCatalogAnimals(animals, "adoption");

  if (adoptionAnimals.length === 0) {
    return [{ slug: "__placeholder__" }];
  }

  return adoptionAnimals.map(({ slug }) => ({
    slug,
  }));
}

function getAdoptionAnimalOrNotFound(slug: string) {
  const animal = getPublicAnimalBySlug(animals, slug, "adoption");

  if (!animal) {
    notFound();
  }

  return animal;
}

export async function generateMetadata({ params }: PageProps<"/abrigo/[slug]">): Promise<Metadata> {
  const { slug } = await params;

  const animal = getAdoptionAnimalOrNotFound(slug);

  return {
    title: `${animal.name} | Adoção responsável | Canil Foster`,
    description: animal.description,
  };
}

export default async function AdoptionProfilePage({ params }: PageProps<"/abrigo/[slug]">) {
  const { slug } = await params;

  const animal = getAdoptionAnimalOrNotFound(slug);

  return (
    <main className="bg-ivory py-section">
      <AnimalProfile
        animal={animal}
        backHref={routes.shelterCatalog}
        backLabel="Voltar ao catálogo de adoção"
        actions={<AnimalInterest animal={animal} />}
      />
    </main>
  );
}
