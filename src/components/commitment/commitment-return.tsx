import Image from "next/image";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ReturnPrinciples } from "@/components/commitment/return-principles";
import { ReturnTimeline } from "@/components/commitment/return-timeline";
import { ReturnFAQ } from "@/components/commitment/return-faq";
import { ReturnMessage } from "@/components/commitment/return-message";
import { commitmentSectionIds } from "@/config/routes";

export function CommitmentReturn() {
  return (
    <section
      id={commitmentSectionIds.animalReturn}
      aria-labelledby="commitment-return-title"
      className="bg-background py-section"
    >
      <Container>
        <SectionHeading
          headingId="commitment-return-title"
          eyebrow="Reacolhimento responsável"
          title="Nossos portões estarão sempre abertos."
          description="Sabemos que a vida pode mudar de maneiras que nem sempre conseguimos prever."
          align="center"
        />

        <div className="mx-auto mt-6 max-w-3xl space-y-4 text-center text-body text-pretty text-muted">
          <p>
            Novas responsabilidades, dificuldades e circunstâncias inesperadas podem transformar até
            mesmo os planos feitos com todo o carinho.
          </p>

          <p>
            Se um dia você perceber que já não consegue oferecer os cuidados de que seu amigo
            precisa, queremos que saiba que poderá contar conosco.
          </p>

          <p>
            Independentemente do motivo, da idade do animal ou do tempo que tenha passado desde sua
            chegada à família, nosso compromisso será recebê-lo novamente e cuidar de seu próximo
            capítulo.
          </p>
        </div>

        <p
          data-back-to-top-avoid
          className="mx-auto mt-6 max-w-3xl text-center text-lead font-medium text-balance text-forest"
        >
          Com respeito, compreensão e sem julgamentos.
        </p>

        <div className="relative mt-10 aspect-[4/3] w-full overflow-hidden rounded-card bg-sage sm:aspect-video lg:mt-12 lg:aspect-[21/9]">
          <Image
            src="/images/commitment/return.webp"
            alt="Cuidadora do Foster recebendo carinhosamente dois cães diante dos portões abertos da instituição."
            fill
            sizes="(min-width: 1280px) 1200px, (min-width: 1024px) calc(100vw - 5rem), 92vw"
            className="object-cover object-center"
          />
        </div>

        <ReturnPrinciples />
        <ReturnTimeline />
        <ReturnFAQ />
        <ReturnMessage />
      </Container>
    </section>
  );
}
