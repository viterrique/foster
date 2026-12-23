import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { routes } from "@/config/routes";
import { cn } from "@/lib/cn";

export function CommitmentHero() {
  return (
    <section aria-labelledby="commitment-hero-title" className="bg-ivory py-section">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <div className="min-w-0">
          <p className="text-small font-semibold tracking-widest text-saddle-dark uppercase">
            Compromisso Foster
          </p>

          <h1
            id="commitment-hero-title"
            className={cn(
              "mt-4 text-balance text-heading",
              "max-[430px]:text-[clamp(2rem,10vw,2.625rem)]",
              "lg:text-[clamp(3rem,4.5vw,4rem)]",
            )}
          >
            Uma responsabilidade para toda a vida.
          </h1>

          <p className="mt-6 max-w-reading text-lead text-muted">
            Nosso compromisso começa antes da chegada de um animal à sua nova família e continua por
            toda a sua vida. Cada história merece cuidado, respeito e a segurança de sempre ter para
            onde voltar.
          </p>

          <div className="mt-8">
            <Link
              href={routes.commitmentOverview}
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
              Conheça nosso processo
              <ArrowDown size={20} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-sage">
          <Image
            src="/images/commitment/hero.webp"
            alt="Duas pessoas interagem com um pastor-alemão e um cão sem raça definida, acompanhadas por uma profissional do Foster."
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
