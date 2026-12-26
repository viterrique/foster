import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Clock3 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { routes } from "@/config/routes";
import { cn } from "@/lib/cn";

export function TransparencyHero() {
  return (
    <section aria-labelledby="transparency-hero-title" className="bg-ivory py-section">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <div className="min-w-0">
          <p className="text-small font-semibold tracking-widest text-saddle-dark uppercase">
            Transparência
          </p>

          <h1
            id="transparency-hero-title"
            className={cn(
              "mt-4 text-balance text-heading",
              "max-[430px]:text-[clamp(2rem,10vw,2.625rem)]",
              "lg:text-[clamp(3rem,4.5vw,4rem)]",
            )}
          >
            O cuidado também se constrói com transparência.
          </h1>

          <p className="mt-6 max-w-reading text-lead text-pretty text-heading">
            Acreditamos que cuidar de uma vida exige responsabilidade, planejamento e a capacidade
            de continuar presente mesmo diante das dificuldades.
          </p>

          <p className="mt-4 max-w-reading text-body leading-relaxed text-pretty text-muted">
            O Foster foi idealizado para unir a criação responsável de pastores-alemães ao
            acolhimento de animais em situação de vulnerabilidade, desenvolvendo um modelo capaz de
            sustentar suas próprias atividades.
          </p>

          <div className="mt-6">
            <Badge variant="default" size="md" icon={Clock3}>
              Projeto em fase de implantação
            </Badge>
          </div>
          <div className="mt-8">
            <Link
              href={routes.transparencyModel}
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
              Entenda nosso modelo
              <ArrowDown size={20} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-sage">
          <Image
            src="/images/transparency/hero.webp"
            alt="Cuidadora do Foster preparando a alimentação de um pastor-alemão e de um cachorro acolhido nas instalações da instituição."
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
