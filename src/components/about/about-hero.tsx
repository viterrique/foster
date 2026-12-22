import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Sprout } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { routes } from "@/config/routes";
import { cn } from "@/lib/cn";

export function AboutHero() {
  return (
    <section aria-labelledby="about-hero-title" className="bg-ivory py-section">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="min-w-0">
            <p className="text-small font-semibold tracking-widest text-saddle-dark uppercase">
              Sobre o Foster
            </p>

            <h1
              id="about-hero-title"
              className="mt-4 text-balance text-heading max-[360px]:text-[2.25rem]"
            >
              Um lugar para cada amigo.
            </h1>

            <p className="mt-6 max-w-reading text-lead text-muted">
              O Canil Foster nasce do sonho de unir a criação responsável de pastores-alemães ao
              acolhimento de animais em situação de vulnerabilidade. Um lugar onde cada vida possa
              encontrar respeito, cuidado e a oportunidade de construir uma nova história.
            </p>

            <div className="mt-8">
              <Link
                href={routes.aboutStory}
                className={cn(
                  buttonVariants({
                    variant: "primary",
                    size: "lg",
                  }),
                  "w-full sm:w-auto",
                )}
              >
                Conheça nossa história
                <ArrowDown size={20} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-sage">
            <Image
              src="/images/about/hero.webp"
              alt="Representação conceitual dos portões abertos do Canil Foster, com um pastor-alemão e um gato diante das futuras instalações."
              fill
              sizes="(min-width: 1280px) 584px, (min-width: 1024px) 46vw, 92vw"
              loading="eager"
              fetchPriority="high"
              className="object-cover object-center"
            />
          </div>
        </div>

        <aside
          aria-labelledby="about-project-title"
          className="mt-12 flex flex-col items-start gap-5 rounded-card bg-sage p-6 md:flex-row md:gap-6 md:p-8 lg:mt-16"
        >
          <Sprout size={36} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-forest" />

          <div className="min-w-0">
            <h2 id="about-project-title" className="text-h4 text-heading">
              Um sonho em construção.
            </h2>

            <p className="mt-3 max-w-4xl text-body text-charcoal">
              O Canil Foster ainda está em fase de planejamento. Este site representa o primeiro
              passo para transformar em realidade o sonho de construir um lugar onde cada vida
              encontre cuidado, respeito e novas oportunidades.
            </p>

            <p className="mt-3 max-w-4xl text-small text-muted">
              As imagens das instalações são representações conceituais da estrutura que desejamos
              construir. Os perfis de animais para aquisição e adoção são fictícios e ilustram como
              o projeto funcionará no futuro.
            </p>
          </div>
        </aside>
      </Container>
    </section>
  );
}
