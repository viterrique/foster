import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { routes } from "@/config/routes";
import { cn } from "@/lib/cn";

export function ShepherdsHero() {
  return (
    <section
      aria-labelledby="shepherds-hero-title"
      className="bg-ivory py-section"
    >
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <div className="min-w-0">
          <p className="text-small font-semibold tracking-widest text-saddle-dark uppercase">
            Nossa criação
          </p>

          <h1
            id="shepherds-hero-title"
            className="mt-4 text-heading"
          >
            Pastores-alemães
          </h1>

          <p className="mt-6 max-w-reading text-lead text-muted">
            Inteligência, lealdade e equilíbrio. Conheça nossos
            pastores-alemães e a dedicação por trás de uma criação
            responsável, voltada à proteção, à guarda pessoal e ao
            companheirismo.
          </p>

          <div className="mt-8">
            <Link
              href={routes.shepherdsBreed}
              className={cn(
                buttonVariants({
                  variant: "primary",
                  size: "lg",
                }),
                "w-full sm:w-auto",
              )}
            >
              Conheça a raça
              <ArrowDown size={20} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-sage">
          <Image
            src="/images/shepherds/hero.webp"
            alt="Pastor-alemão adulto de pelagem preta e dourada em pé sobre o gramado."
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