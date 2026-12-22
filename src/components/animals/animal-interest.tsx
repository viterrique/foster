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

  const process = isSale ? "aquisição" : "adoção";

  if (animal.status === "reserved") {
    const catalogHref = isSale ? routes.shepherdsCatalog : routes.shelterCatalog;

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
          {isSale
            ? `Neste momento, não estamos recebendo novas manifestações de interesse para ${animal.name}. Você pode conhecer outros companheiros do Foster.`
            : `${animal.name} está participando de um processo de adoção. Neste momento, não estamos recebendo novas manifestações de interesse. Você pode conhecer outros companheiros do Foster.`}
        </p>

        <Link
          href={catalogHref}
          data-back-to-top-avoid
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
          Estamos preparando nossos canais oficiais para receber manifestações de interesse{" "}
          {isSale ? `em conhecer ${animal.name}.` : `na adoção de ${animal.name}.`}
        </p>

        <p className="mt-3 text-body text-charcoal">
          Em breve, você poderá conversar diretamente com nossa equipe e esclarecer suas dúvidas
          sobre o processo de {process} responsável.
        </p>
      </section>
    );
  }

  const title = isSale ? `Quer conhecer ${animal.name}?` : `Gostaria de adotar ${animal.name}?`;

  const actionLabel = isSale ? "Manifestar interesse" : "Tenho interesse na adoção";

  return (
    <section>
      <h2 className="text-h4 text-heading">{title}</h2>

      <p className="mt-3 text-body text-muted">
        Converse com nossa equipe para saber mais sobre {animal.name} e entender como funciona o
        processo de {process} responsável.
      </p>

      <a
        href={interestUrl}
        data-back-to-top-avoid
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

        {actionLabel}

        <span className="sr-only">
          {isSale ? ` em conhecer ${animal.name}` : ` de ${animal.name}`} pelo WhatsApp (abre em
          nova aba)
        </span>
      </a>

      <p className="mt-4 text-small text-muted">
        {!isSale && <>Todas as adoções passam por triagem, entrevista e acompanhamento. </>}O
        primeiro contato não representa uma reserva ou compromisso de {process}.
      </p>
    </section>
  );
}
