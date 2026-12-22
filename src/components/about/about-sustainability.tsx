import { Sprout } from "lucide-react";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { sustainabilityItems } from "@/data/sustainability";
import { aboutSectionIds } from "@/config/routes";

export function AboutSustainability() {
  return (
    <section
      id={aboutSectionIds.sustainability}
      aria-labelledby="about-sustainability-title"
      className="bg-surface py-section-compact"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 xl:gap-24">
          <div>
            <SectionHeading
              headingId="about-sustainability-title"
              eyebrow="Nossa sustentabilidade"
              title="Cuidar hoje e continuar cuidando."
            />

            <div className="mt-6 max-w-reading space-y-4 text-body leading-relaxed text-charcoal lg:space-y-5">
              <p>
                A proposta do Foster é destinar os recursos provenientes da venda dos
                pastores-alemães à manutenção do canil e do abrigo, contribuindo para o cuidado de
                todos os animais, independentemente de sua origem ou finalidade.
              </p>

              <p>
                Queremos construir um modelo capaz de sustentar as atividades da instituição ao
                longo do tempo, respeitando o bem-estar dos animais, valorizando nossa equipe e
                reduzindo a dependência de campanhas e doações recorrentes.
              </p>
            </div>
          </div>

          <ul className="divide-y divide-forest/15">
            {sustainabilityItems.map(({ id, title, detailedDescription, icon: Icon }) => (
              <li
                key={id}
                className="flex items-start gap-4 py-5 first:pt-0 last:pb-0 md:gap-6 md:py-6"
              >
                <Icon
                  size={36}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="shrink-0 text-saddle"
                />

                <div className="min-w-0">
                  <h3 className="text-h4 text-balance text-forest">{title}</h3>

                  <p className="mt-3 text-body leading-relaxed text-charcoal">
                    {detailedDescription}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 rounded-panel bg-sage p-6 md:p-8 lg:mt-12 lg:p-12">
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <Sprout size={44} strokeWidth={1.5} aria-hidden="true" className="text-saddle-dark" />

            <h3 className="mt-5 text-h3 text-balance text-forest">Crescer com responsabilidade</h3>

            <div className="mt-5 max-w-reading space-y-4 text-body leading-relaxed text-charcoal lg:space-y-5">
              <p>
                Respeitar os limites da instituição também é uma forma de cuidar. Quando atingirmos
                nossa capacidade de acolhimento, poderemos precisar suspender temporariamente a
                entrada de novos animais para preservar a qualidade de vida daqueles que já
                estiverem sob nossa responsabilidade.
              </p>

              <p>
                Essa decisão não altera nosso compromisso de receber de volta os animais vendidos ou
                adotados pelo Foster. Nenhum deles deverá ser abandonado por falta de uma
                alternativa.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
