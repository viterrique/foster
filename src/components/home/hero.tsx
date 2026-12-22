import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { routes } from "@/config/routes";
import { cn } from "@/lib/cn";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex items-end overflow-hidden bg-forest lg:min-h-[44rem] lg:items-center"
    >
      <div className="absolute inset-x-0 top-0 -z-20 h-[22rem] md:h-[40vw] lg:h-full">
        <Image
          src="/images/home/hero.webp"
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="object-cover object-[79%_top] lg:object-top"
        />
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-transparent from-[8rem] to-forest to-[16rem] md:from-[25vw] md:to-[38vw] lg:bg-linear-to-r lg:from-forest/95 lg:from-0% lg:via-forest/85 lg:via-[52%] lg:to-transparent lg:to-[76%]"
      />

      <Container className="pt-64 pb-12 md:pt-[38vw] lg:py-20">
        <div className="max-w-3xl lg:max-w-[min(53vw,48rem)]">
          <p className="text-small font-semibold tracking-[0.2em] text-golden uppercase">
            Canil Foster
          </p>

          <h1 id="hero-title" className="mt-4 text-ivory">
            Nascidos para proteger.
            <span className="block text-golden">Unidos pelo cuidado.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lead text-sage">
            Criamos pastores-alemães para proteção e guarda pessoal e acolhemos animais de todas as
            espécies que precisam de uma nova oportunidade.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <Link
              href={routes.shepherds}
              data-back-to-top-avoid
              className={cn(
                buttonVariants({
                  variant: "golden",
                  size: "lg",
                }),
                "w-full sm:w-auto",
              )}
            >
              Conheça nossos pastores
              <ArrowRight size={20} aria-hidden="true" />
            </Link>

            <Link
              href={routes.shelter}
              data-back-to-top-avoid
              className={cn(
                buttonVariants({
                  variant: "outlineLight",
                  size: "lg",
                }),
                "w-full sm:w-auto",
              )}
            >
              <Heart size={20} aria-hidden="true" />
              Quero adotar
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
