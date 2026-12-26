import { Check, Info } from "lucide-react";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { transparencySectionIds } from "@/config/routes";
import { sustainabilityItems } from "@/data/sustainability";
import { cn } from "@/lib/cn";

export function ResourceAllocation() {
  return (
    <section
      id={transparencySectionIds.resourceAllocation}
      aria-labelledby="resource-allocation-title"
      className="bg-ivory py-section-compact"
    >
      <Container>
        <SectionHeading
          data-back-to-top-avoid
          headingId="resource-allocation-title"
          eyebrow="Destinação dos recursos"
          title="Para onde vão os recursos do Foster?"
          description="Conheça as principais áreas em que planejamos aplicar os recursos provenientes da venda dos pastores-alemães para manter o funcionamento do canil e do abrigo."
          align="center"
        />

        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12 lg:gap-8">
          {sustainabilityItems.map(({ id, title, detailedDescription, expenses, icon: Icon }) => (
            <li
              key={id}
              className={cn(
                "flex flex-col rounded-card border border-forest/10 bg-surface p-6 lg:p-8",
                "md:row-span-3 md:grid md:grid-rows-subgrid md:gap-y-0",
              )}
            >
              <div data-back-to-top-avoid className="flex items-center gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-sage">
                  <Icon size={26} strokeWidth={1.5} aria-hidden="true" className="text-forest" />
                </div>

                <h3 className="text-h4 text-balance text-forest">{title}</h3>
              </div>

              <p
                data-back-to-top-avoid
                className="mt-5 text-body leading-relaxed text-pretty text-charcoal"
              >
                {detailedDescription}
              </p>

              <div className="mt-6 border-t border-forest/10 pt-5">
                <p data-back-to-top-avoid className="text-small font-semibold text-forest">
                  Exemplos de utilização
                </p>

                <ul className="mt-4 space-y-3">
                  {expenses.map((expense) => (
                    <li key={expense} data-back-to-top-avoid className="flex items-start gap-3">
                      <Check
                        size={18}
                        strokeWidth={2}
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-saddle-dark"
                      />

                      <span className="text-body leading-relaxed text-charcoal">{expense}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>

        <div
          data-back-to-top-avoid
          className="mx-auto mt-8 flex max-w-reading items-start gap-3 lg:mt-10"
        >
          <Info
            size={20}
            strokeWidth={1.75}
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-saddle-dark"
          />

          <p className="text-small leading-relaxed text-pretty text-muted">
            O Foster está em fase de implantação. As informações apresentadas refletem nosso
            planejamento e poderão ser ajustadas conforme as necessidades dos animais, a estrutura
            disponível e a realidade financeira da instituição.
          </p>
        </div>
      </Container>
    </section>
  );
}
