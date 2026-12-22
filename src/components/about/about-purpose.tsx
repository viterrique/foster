import { Heart } from "lucide-react";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { purposePillars } from "@/data/about-purpose";
import { aboutSectionIds } from "@/config/routes";

export function AboutPurpose() {
  return (
    <section
      id={aboutSectionIds.purpose}
      aria-labelledby="about-purpose-title"
      className="bg-surface py-section-compact"
    >
      <Container>
        <SectionHeading
          headingId="about-purpose-title"
          eyebrow="Nosso propósito"
          title="Dois caminhos, um mesmo propósito."
          description="Antes de existir o desejo de criar pastores-alemães, já existia o sonho de construir um lugar para acolher."
          align="center"
          className="mx-auto max-w-3xl"
        />

        <div className="mx-auto mt-8 max-w-reading space-y-4 text-body leading-relaxed text-charcoal lg:mt-10 lg:space-y-5">
          <p>
            Uma das grandes inspirações para esse sonho veio do trabalho da{" "}
            <strong className="font-semibold text-forest">AuFamily</strong>, um abrigo de animais de
            Belém, no Pará. Acompanhar suas histórias de resgate, recuperação e adoção, além de
            contribuir com a causa, despertou uma profunda admiração pela dedicação de quem escolhe
            cuidar de vidas que, tantas vezes, foram esquecidas.
          </p>

          <p>
            Cada história também trazia uma reflexão sobre os desafios de manter um abrigo. Afinal,
            oferecer alimentação, atendimento veterinário, segurança e carinho exige recursos e
            dedicação todos os dias.
          </p>

          <p className="pt-2 text-center font-heading text-h4 font-semibold text-balance text-forest">
            Como tornar esse cuidado sustentável ao longo do tempo?
          </p>
        </div>

        <div className="mx-auto mt-8 grid max-w-5xl gap-6 lg:mt-12 lg:grid-cols-2 lg:gap-8">
          {purposePillars.map(({ id, title, icon: Icon, paragraphs }) => (
            <article
              key={id}
              aria-labelledby={`purpose-${id}-title`}
              className="rounded-card bg-background p-6 md:p-8 lg:p-10"
            >
              <Icon size={40} strokeWidth={1.5} aria-hidden="true" className="text-saddle" />

              <h3
                id={`purpose-${id}-title`}
                className="mt-5 text-h4 text-balance text-forest lg:min-h-[2lh]"
              >
                {title}
              </h3>

              <div className="mt-5 space-y-4 text-body leading-relaxed text-charcoal lg:space-y-5">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div aria-hidden="true" className="mt-8 flex items-center justify-center gap-4 lg:mt-12">
          <span className="h-px w-16 bg-golden" />

          <Heart size={24} strokeWidth={1.5} className="text-saddle" />

          <span className="h-px w-16 bg-golden" />
        </div>

        <div className="mx-auto mt-8 max-w-reading text-center lg:mt-10">
          <h3 className="text-h3 text-balance text-forest">Quando os dois caminhos se encontram</h3>

          <div className="mt-6 space-y-4 text-body leading-relaxed text-charcoal lg:space-y-5">
            <p>
              A proposta do Foster é destinar os recursos provenientes da venda dos pastores-alemães
              à manutenção do canil e do abrigo, contribuindo para o cuidado de todos os animais que
              passarem por nossos portões.
            </p>

            <p>
              Esse modelo ainda está sendo estudado e planejado. Queremos compreender sua
              viabilidade e construir uma estrutura que possa oferecer cuidados contínuos,
              respeitando os limites da instituição e, acima de tudo, o bem-estar dos animais.
            </p>
          </div>

          <p className="mt-8 font-heading text-quote text-balance text-forest italic">
            Um sonho em que cuidar de uma vida também possa ajudar a transformar outras.
          </p>
        </div>
      </Container>
    </section>
  );
}
