import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { transparencySectionIds } from "@/config/routes";
import { financialReserveItems, financialReserveMessage } from "@/data/financial-reserve";

export function FinancialReserve() {
  return (
    <section
      id={transparencySectionIds.financialReserve}
      aria-labelledby="financial-reserve-title"
      className="bg-forest py-section-compact"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 xl:gap-24">
          <div>
            <SectionHeading
              data-back-to-top-avoid
              headingId="financial-reserve-title"
              eyebrow="Reserva financeira"
              title="O cuidado precisa continuar, mesmo diante do inesperado."
              tone="inverse"
            />

            <div className="mt-6 max-w-reading space-y-4 text-body leading-relaxed text-sage lg:space-y-5">
              <p data-back-to-top-avoid>
                Emergências veterinárias, imprevistos estruturais e períodos de menor arrecadação
                podem fazer parte da realidade de uma instituição que cuida de animais.
              </p>

              <p data-back-to-top-avoid>
                Por isso, pretendemos constituir uma reserva financeira que ajude o Foster a
                enfrentar essas situações, preservando a qualidade dos cuidados oferecidos e os
                compromissos assumidos com cada vida sob nossa responsabilidade.
              </p>
            </div>
          </div>

          <ul className="divide-y divide-ivory/20">
            {financialReserveItems.map(({ id, title, description, icon: Icon }) => (
              <li
                key={id}
                data-back-to-top-avoid
                className="flex items-start gap-4 py-6 first:pt-0 last:pb-0 md:gap-6"
              >
                <Icon
                  size={36}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="shrink-0 text-golden"
                />

                <div className="min-w-0">
                  <h3 className="text-h4 text-balance text-ivory">{title}</h3>

                  <p className="mt-3 text-body leading-relaxed text-pretty text-sage">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 border-t border-ivory/20 pt-8 lg:mt-12 lg:pt-10">
          <div data-back-to-top-avoid className="mx-auto max-w-reading text-center">
            <h3 className="text-h3 text-balance text-ivory">{financialReserveMessage.title}</h3>

            <p className="mt-4 text-body leading-relaxed text-pretty text-sage">
              {financialReserveMessage.description}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
