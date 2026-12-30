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
            Encontre o atendimento para aquisição, adoção ou reacolhimento e tire suas dúvidas sobre
            o Foster.
          </p>

          {isPreparing && (
            <>
              <p className="mt-4 max-w-reading text-body leading-relaxed text-pretty text-muted">
                Publicaremos os canais oficiais aqui quando o Foster iniciar suas atividades.
              </p>

              <div className="mt-6">
                <Badge variant="default" size="md" icon={Clock3}>
                  Canais em preparação
                </Badge>
              </div>
            </>
          )}

          <div className="mt-8 flex w-full flex-col items-start gap-3">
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

            <div className="flex w-full flex-col items-start gap-1">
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
                    "motion-reduce:transition-none",
                    "max-sm:w-full max-sm:justify-center",
                  )}
                >
                  Precisa de reacolhimento?
                  <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
                </a>
              )}

              <a
                href={routes.contactInformation}
                data-back-to-top-avoid
                className={cn(
                  "inline-flex min-h-11 items-center gap-2",
                  "text-small font-medium text-muted",
                  "underline-offset-4 transition-colors duration-200",
                  "hover:text-forest hover:underline",
                  "focus-visible:outline-forest",
                  "motion-reduce:transition-none",
                  "max-sm:w-full max-sm:justify-center",
                )}
              >
                <span className="text-center text-balance">Horários, localização e visitas</span>

                <ArrowDown size={16} aria-hidden="true" className="shrink-0" />
              </a>
            </div>
          </div>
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
