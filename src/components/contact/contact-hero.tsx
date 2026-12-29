import Image from "next/image";
import { ArrowDown, ArrowRight, Clock3 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { routes } from "@/config/routes";
import { contactPurposes } from "@/data/contact-purposes";
import { cn } from "@/lib/cn";

type ContactHeroProps = {
  hasServices?: boolean;
  hasReturnSection?: boolean;
};

export function ContactHero({ hasServices = false, hasReturnSection = false }: ContactHeroProps) {
  const isPreparing = Object.values(contactPurposes).every(({ status }) => status === "preparing");

  const hasActions = hasServices || hasReturnSection;

  return (
    <section aria-labelledby="contact-hero-title" className="bg-ivory py-section">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <div className="min-w-0">
          <p className="text-small font-semibold tracking-widest text-saddle-dark uppercase">
            Contato
          </p>

          <h1
            id="contact-hero-title"
            className={cn(
              "mt-4 text-balance text-heading",
              "max-[430px]:text-[clamp(2rem,10vw,2.625rem)]",
              "lg:text-[clamp(3rem,4.5vw,4rem)]",
            )}
          >
            Vamos conversar?
          </h1>

          <p className="mt-6 max-w-reading text-lead text-pretty text-heading">
            Seja para conhecer nossos pastores-alemães, oferecer um novo lar a um animal ou buscar
            orientação para um reacolhimento, queremos que você encontre aqui o apoio de que
            precisa.
          </p>

          {isPreparing && (
            <>
              <p className="mt-4 max-w-reading text-body leading-relaxed text-pretty text-muted">
                O Foster está em fase de implantação. Nossos canais oficiais serão disponibilizados
                nesta página assim que iniciarmos as atividades.
              </p>

              <div className="mt-6">
                <Badge variant="default" size="md" icon={Clock3}>
                  Canais em preparação
                </Badge>
              </div>
            </>
          )}

          {hasActions && (
            <div className="mt-8 flex flex-col items-start gap-4">
              {hasServices && (
                <a
                  href={routes.contactServices}
                  data-back-to-top-avoid
                  className={cn(
                    buttonVariants({
                      variant: "primary",
                      size: "lg",
                    }),
                    "w-full sm:w-auto",
                    "max-[360px]:px-4 max-[360px]:text-base",
                  )}
                >
                  Encontrar atendimento
                  <ArrowDown size={20} aria-hidden="true" />
                </a>
              )}

              {hasReturnSection && (
                <a
                  href={routes.contactReturn}
                  data-back-to-top-avoid
                  className={cn(
                    "inline-flex min-h-11 items-center gap-2",
                    "font-semibold text-forest",
                    "underline-offset-4 transition-colors duration-200",
                    "hover:text-saddle-dark hover:underline",
                    "focus-visible:outline-forest",
                    "max-sm:w-full max-sm:justify-center",
                  )}
                >
                  Precisa de reacolhimento?
                  <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
                </a>
              )}
            </div>
          )}
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-sage">
          <Image
            src="/images/contact/hero.webp"
            alt="Imagem conceitual de uma cuidadora do Foster conversando com uma visitante na varanda, acompanhadas por um pastor-alemão e um cachorro acolhido."
            fill
            sizes="(min-width: 1280px) 584px, (min-width: 1024px) 46vw, 92vw"
            loading="eager"
            fetchPriority="high"
            className="object-cover object-center"
          />
        </div>
      </Container>
    </section>
  );
}
