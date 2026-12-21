import Link from "next/link";
import { ArrowRight, Clock3, MessageCircle } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { routes } from "@/config/routes";
import { contactLinks } from "@/data/contact";
import { getAnimalInterestUrl } from "@/lib/animal-interest";
import { canExpressInterest } from "@/lib/animals";
import { cn } from "@/lib/cn";
import type { Animal } from "@/types/animal";

export type AnimalInterestProps = {
  animal: Animal;
};

export function AnimalInterest({ animal }: AnimalInterestProps) {
  const isSale = animal.purpose === "sale";

  if (animal.status === "reserved") {
    const catalogHref = isSale ? routes.shepherdsCatalog : routes.shelter;

    const catalogLabel = isSale ? "Conhecer outros pastores" : "Conhecer outros animais";

    return (
      <section className="rounded-card bg-sage p-6">
        <div className="flex items-start gap-3">
          <Clock3
            size={24}
            strokeWidth={1.75}
            aria-hidden="true"
            className="shrink-0 text-forest"
          />

          <h2 className="text-h4 text-forest">{animal.name} está com reserva confirmada</h2>
        </div>

        <p className="mt-4 text-body text-charcoal">
          Neste momento, não estamos recebendo novas manifestações de interesse para {animal.name}.
          Você pode conhecer outros companheiros do Foster.
        </p>

        <Link
          href={catalogHref}
          className={cn(
            buttonVariants({
              variant: "secondary",
              size: "md",
            }),
            "mt-6 w-full sm:w-auto",
          )}
        >
          {catalogLabel}

          <ArrowRight size={20} aria-hidden="true" />
        </Link>
      </section>
    );
  }

  if (!canExpressInterest(animal)) {
    return null;
  }

  const interestUrl = getAnimalInterestUrl(animal, contactLinks.whatsapp);

  if (!interestUrl) {
    return (
      <section className="rounded-card bg-sage p-6">
        <div className="flex items-start gap-3">
          <Clock3
            size={24}
            strokeWidth={1.75}
            aria-hidden="true"
            className="shrink-0 text-forest"
          />

          <h2 className="text-h4 text-forest">Atendimento em preparação</h2>
        </div>

        <p className="mt-4 text-body text-charcoal">
          Estamos preparando nossos canais oficiais para receber manifestações de interesse em
          conhecer {animal.name}.
        </p>

        <p className="mt-3 text-body text-charcoal">
          Em breve, você poderá conversar diretamente com nossa equipe e esclarecer suas dúvidas.
        </p>
      </section>
    );
  }

  const process = isSale ? "aquisição" : "adoção";

  return (
    <section>
      <h2 className="text-h4 text-heading">Quer conhecer {animal.name}?</h2>

      <p className="mt-3 text-body text-muted">
        Converse com nossa equipe para saber mais sobre {animal.name} e entender como funciona o
        processo de {process} responsável.
      </p>

      <a
        href={interestUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          buttonVariants({
            variant: "primary",
            size: "lg",
          }),
          "mt-6 w-full",
        )}
      >
        <MessageCircle size={20} aria-hidden="true" />
        Manifestar interesse
        <span className="sr-only"> em conhecer {animal.name} pelo WhatsApp (abre em nova aba)</span>
      </a>

      <p className="mt-4 text-small text-muted">
        O primeiro contato não representa uma reserva ou compromisso de {process}.
      </p>
    </section>
  );
}
