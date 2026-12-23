import Image from "next/image";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ScreeningCriteria } from "@/components/commitment/screening-criteria";
import { ScreeningFAQ } from "@/components/commitment/screening-faq";
import { ScreeningMessage } from "@/components/commitment/screening-message";
import { commitmentSectionIds } from "@/config/routes";

export function CommitmentScreening() {
  return (
    <section
      id={commitmentSectionIds.screening}
      aria-labelledby="commitment-screening-title"
      className="bg-ivory py-section"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0 lg:order-2">
            <SectionHeading
              headingId="commitment-screening-title"
              eyebrow="01 — Avaliação de compatibilidade"
              title="Conhecer você é o primeiro passo."
            />

            <p className="mt-6 max-w-reading text-lead text-heading">
              Antes de uma nova história começar, queremos conhecer as pessoas que farão parte dela.
            </p>

            <div className="mt-6 max-w-reading space-y-4 text-body text-muted">
              <p>
                Cada animal possui sua própria personalidade, suas necessidades e sua maneira de se
                relacionar com o mundo. Da mesma forma, cada família tem uma rotina, uma história e
                diferentes possibilidades de cuidado.
              </p>

              <p>
                Durante a avaliação de compatibilidade, buscamos compreender suas expectativas,
                conhecer o ambiente onde o animal viverá e identificar como podemos ajudar vocês a
                construir uma relação segura, saudável e duradoura.
              </p>
            </div>

            <div
              data-back-to-top-avoid
              className="mt-8 max-w-reading border-l-2 border-golden pl-5"
            >
              <p className="text-body font-medium text-forest">
                Se alguma adaptação for necessária, queremos orientar você nesse caminho. Estar
                disposto a aprender e se preparar também é uma forma de demonstrar amor e
                responsabilidade.
              </p>
            </div>
          </div>

          <div className="relative mx-auto aspect-[4/5] w-full max-w-lg overflow-hidden rounded-card bg-sage lg:order-1 lg:max-w-none">
            <Image
              src="/images/commitment/screening.webp"
              alt="Mulher sentada no tapete de sua sala acariciando um gato em um ambiente doméstico preparado para recebê-lo."
              fill
              sizes="(min-width: 1280px) 568px, (min-width: 1024px) 45vw, (min-width: 640px) 512px, 92vw"
              className="object-cover object-center"
            />
          </div>
        </div>
        <ScreeningCriteria />
        <ScreeningFAQ />
        <ScreeningMessage />
      </Container>
    </section>
  );
}
