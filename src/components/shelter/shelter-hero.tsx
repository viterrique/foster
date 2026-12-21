import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { routes } from "@/config/routes";
import { cn } from "@/lib/cn";

export function ShelterHero() {
  return (
    <section aria-labelledby="shelter-hero-title" className="bg-ivory py-section">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <div className="min-w-0">
          <p className="text-small font-semibold tracking-widest text-saddle-dark uppercase">
            Abrigo Foster
          </p>

          <h1 id="shelter-hero-title" className="mt-4 text-balance text-heading">
            Toda vida merece uma nova oportunidade.
          </h1>

          <p className="mt-6 max-w-reading text-lead text-muted">
            Acolher animais em situação de vulnerabilidade, respeitar a história de cada um e
            ajudá-los a encontrar uma família que os receba com carinho e responsabilidade.
          </p>

          <div className="mt-8">
            <Link
              href={routes.shelterCatalog}
              className={cn(
                buttonVariants({
                  variant: "primary",
                  size: "lg",
                }),
                "w-full sm:w-auto",
              )}
            >
              Conheça nossos animais
              <ArrowDown size={20} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-sage">
          <Image
            src="/images/shelter/hero.webp"
            alt="Cão de pelagem caramelo e branca e gato cinza descansando juntos na varanda do abrigo."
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
