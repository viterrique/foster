import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { AnimalStatusBadge } from "@/components/animals/animal-status-badge";
import { Container } from "@/components/ui/container";
import { routes } from "@/config/routes";
import { animals } from "@/data/animals";
import { getCatalogAnimals, getPublicAnimalBySlug } from "@/lib/animals";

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
      <Container>
        <Link
          href={routes.shepherdsCatalog}
          className="inline-flex min-h-11 items-center gap-2 font-semibold text-sage-dark hover:underline"
        >
          <ArrowLeft size={20} aria-hidden="true" />
          Voltar para os pastores
        </Link>

        <div className="mt-10 max-w-reading space-y-6">
          <AnimalStatusBadge status={shepherd.status} />

          <h1 className="text-heading">{shepherd.name}</h1>

          <p className="text-lead text-muted">{shepherd.description}</p>
        </div>
      </Container>
    </main>
  );
}
