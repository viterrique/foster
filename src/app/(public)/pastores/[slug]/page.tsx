import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AnimalProfile } from "@/components/animals/animal-profile";
import { routes } from "@/config/routes";
import { animals } from "@/data/animals";
import { getCatalogAnimals, getPublicAnimalBySlug } from "@/lib/animals";
import { AnimalInterest } from "@/components/animals/animal-interest";

export function generateStaticParams() {
  const shepherds = getCatalogAnimals(animals, "sale");

  if (shepherds.length === 0) {
    return [{ slug: "__placeholder__" }];
  }

  return shepherds.map(({ slug }) => ({
    slug,
  }));
}

function getShepherdOrNotFound(slug: string) {
  const shepherd = getPublicAnimalBySlug(animals, slug, "sale");

  if (!shepherd) {
    notFound();
  }

  return shepherd;
}

export async function generateMetadata({
  params,
}: PageProps<"/pastores/[slug]">): Promise<Metadata> {
  const { slug } = await params;

  const shepherd = getShepherdOrNotFound(slug);

  return {
    title: `${shepherd.name} | Pastores-alemães | Canil Foster`,
    description: shepherd.description,
  };
}

export default async function ShepherdProfilePage({ params }: PageProps<"/pastores/[slug]">) {
  const { slug } = await params;

  const shepherd = getShepherdOrNotFound(slug);

  return (
    <main className="bg-ivory py-section">
      <AnimalProfile
        animal={shepherd}
        backHref={routes.shepherdsCatalog}
        backLabel="Voltar para os pastores"
        actions={<AnimalInterest animal={shepherd} />}
      />
    </main>
  );
}
