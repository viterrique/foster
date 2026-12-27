import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { AnimalDetails } from "@/components/animals/animal-details";
import { AnimalGallery } from "@/components/animals/animal-gallery";
import { Container } from "@/components/ui/container";
import type { AppRoute } from "@/config/routes";
import type { Animal } from "@/types/animal";

export type AnimalProfileProps = {
  animal: Animal;
  backHref: AppRoute;
  backLabel: string;
  actions?: ReactNode;
};

export function AnimalProfile({ animal, backHref, backLabel, actions }: AnimalProfileProps) {
  return (
    <Container>
      <Link
        href={backHref}
        className="inline-flex min-h-11 items-center gap-2 font-semibold text-sage-dark underline-offset-4 hover:underline"
      >
        <ArrowLeft size={20} aria-hidden="true" />

        {backLabel}
      </Link>

      <article className="mt-8 grid items-start gap-10 lg:mt-10 lg:grid-cols-2 lg:gap-12">
        <div className="animal-profile-gallery min-w-0">
          <AnimalGallery key={animal.id} images={animal.images} animalName={animal.name} />
        </div>

        <div className="min-w-0">
          <AnimalDetails animal={animal} />

          {actions && <div className="mt-8 border-t border-sage pt-8 empty:hidden">{actions}</div>}
        </div>
      </article>
    </Container>
  );
}
