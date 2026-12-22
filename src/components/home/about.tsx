import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { routes } from "@/config/routes";
import { cn } from "@/lib/cn";
import { institution } from "@/data/institution";

export function About() {
  return (
    <section aria-labelledby="about-title" className="bg-background py-section">
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            headingId="about-title"
            eyebrow="Sobre o Foster"
            title="Um lugar para cada amigo."
            description="O Canil Foster nasceu do propósito de unir a criação responsável de pastores-alemães ao acolhimento de animais em situação de vulnerabilidade."
          />

          <p className="mt-5 text-body text-muted">
            Nosso compromisso é destinar os recursos provenientes da venda dos pastores à manutenção
            do canil e do abrigo, garantindo cuidados, recuperação e novas oportunidades para os
            animais acolhidos.
          </p>

          <Link
            href={routes.about}
            data-back-to-top-avoid
            className={cn(
              buttonVariants({
                variant: "secondary",
                size: "md",
              }),
              "mt-8 w-full sm:w-auto",
            )}
          >
            Conheça o Foster
            <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>

        <figure className="flex flex-col items-center rounded-card bg-sage px-6 py-10 text-center sm:px-10 sm:py-12 lg:p-14">
          <Quote size={44} aria-hidden="true" className="fill-golden text-golden" />

          <blockquote className="mt-6">
            <p className="font-heading text-quote text-forest italic">{institution.motto}</p>
          </blockquote>

          <span aria-hidden="true" className="mt-8 h-0.5 w-12 rounded-full bg-golden" />

          <figcaption className="mt-4 text-small font-semibold tracking-widest text-sage-dark uppercase">
            Lema do {institution.name}
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
