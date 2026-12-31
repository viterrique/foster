import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock3, Mail, MessageCircle } from "lucide-react";

import { BusinessHours } from "@/components/shared/business-hours";
import { buttonVariants } from "@/components/ui/button";
import { routes } from "@/config/routes";
import {
  getAnimalInterestBusinessHours,
  getAnimalInterestLinks,
  getAnimalInterestPurpose,
} from "@/lib/animal-interest";
import { getContactPurpose, getContactUnavailableLabel } from "@/lib/contact";
import { getAnimalInstagramGuidance } from "@/lib/contact-messages";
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
      <section data-back-to-top-avoid className="rounded-card bg-sage p-6">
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

  const interestLinks = getAnimalInterestLinks(animal);

  if (!interestLinks) {
    return null;
  }

  const purpose = getContactPurpose(getAnimalInterestPurpose(animal));

  if (purpose.status === "closed") {
    return null;
  }

  const hasInterestLinks = Boolean(
    interestLinks.whatsapp || interestLinks.email || interestLinks.instagram,
  );

  if (!hasInterestLinks) {
    const isPreparing = purpose.status === "preparing";

    const unavailableLabel = isPreparing
      ? "Atendimento em preparação"
      : getContactUnavailableLabel(purpose);

    return (
      <section data-back-to-top-avoid className="rounded-card bg-sage p-6">
        <div className="flex items-start gap-3">
          <Clock3
            size={24}
            strokeWidth={1.75}
            aria-hidden="true"
            className="shrink-0 text-forest"
          />

          <h2 className="text-h4 text-forest">{unavailableLabel}</h2>
        </div>

        {isPreparing ? (
          <>
            <p className="mt-4 text-body text-charcoal">
              Estamos preparando nossos canais oficiais para receber manifestações de interesse{" "}
              {isSale ? `em conhecer ${animal.name}.` : `na adoção de ${animal.name}.`}
            </p>

            <p className="mt-3 text-body text-charcoal">
              Em breve, você poderá conversar diretamente com nossa equipe e esclarecer suas dúvidas
              sobre o processo de {process} responsável.
            </p>
          </>
        ) : (
          <p className="mt-4 text-body text-charcoal">
            {purpose.status === "unavailable"
              ? purpose.reason
              : "No momento, nossos canais de atendimento não estão disponíveis para receber manifestações de interesse. Por favor, tente novamente mais tarde."}
          </p>
        )}
      </section>
    );
  }

  const title = isSale ? `Quer conhecer ${animal.name}?` : `Gostaria de adotar ${animal.name}?`;

  const isInstagramPrimary = !(interestLinks.whatsapp || interestLinks.email);

  const instagramGuidance = getAnimalInstagramGuidance(animal);

  const businessHours = getAnimalInterestBusinessHours(animal);

  return (
    <section>
      <h2 data-back-to-top-avoid className="text-h4 text-heading">
        {title}
      </h2>

      <p data-back-to-top-avoid className="mt-3 text-body text-muted">
        Converse com nossa equipe para saber mais sobre {animal.name} e entender como funciona o
        processo de {process} responsável.
      </p>

      <div className="mt-6 flex flex-col gap-3">
        {interestLinks.whatsapp && (
          <a
            href={interestLinks.whatsapp}
            data-back-to-top-avoid
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({
                variant: "primary",
                size: "lg",
              }),
              "w-full",
            )}
          >
            <MessageCircle size={20} aria-hidden="true" />
            Conversar pelo WhatsApp
            <span className="sr-only">{` sobre ${animal.name} (abre em nova aba)`}</span>
          </a>
        )}

        {interestLinks.email && (
          <a
            href={interestLinks.email}
            data-back-to-top-avoid
            className={cn(
              buttonVariants({
                variant: interestLinks.whatsapp ? "secondary" : "primary",
                size: interestLinks.whatsapp ? "md" : "lg",
              }),
              "w-full",
            )}
          >
            <Mail size={20} aria-hidden="true" />
            Enviar e-mail
            <span className="sr-only">{` sobre ${animal.name}`}</span>
          </a>
        )}

        {interestLinks.instagram && (
          <a
            href={interestLinks.instagram}
            data-back-to-top-avoid
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({
                variant: isInstagramPrimary ? "primary" : "secondary",
                size: isInstagramPrimary ? "lg" : "md",
              }),
              "w-full",
            )}
          >
            <ArrowUpRight size={20} aria-hidden="true" />
            Acessar o Instagram
            <span className="sr-only">
              {` para conversar sobre ${animal.name} (abre em nova aba)`}
            </span>
          </a>
        )}
      </div>

      {interestLinks.instagram && (
        <p data-back-to-top-avoid className="mt-3 text-small text-muted">
          {instagramGuidance.introduction}
          <strong className="wrap-anywhere">{instagramGuidance.name}</strong>
          {instagramGuidance.separator}
          <strong className="wrap-anywhere">{instagramGuidance.id}</strong>
          {instagramGuidance.ending}
        </p>
      )}

      {businessHours && (
        <div className="mt-5 border-t border-moss/20 pt-4">
          <h3
            data-back-to-top-avoid
            className="flex items-center gap-2 font-body text-small font-medium text-forest"
          >
            <Clock3
              size={18}
              strokeWidth={1.75}
              aria-hidden="true"
              className="shrink-0 text-moss"
            />
            Horários de atendimento
          </h3>

          <BusinessHours schedule={businessHours} variant="inline" className="mt-2" />
        </div>
      )}

      <p data-back-to-top-avoid className="mt-4 text-small text-muted">
        {!isSale && <>Todas as adoções passam por triagem, entrevista e acompanhamento. </>}O
        primeiro contato não representa uma reserva ou compromisso de {process}.
      </p>
    </section>
  );
}
