import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { transparencySectionIds } from "@/config/routes";
import { sustainabilityModelItems, sustainabilityModelMessage } from "@/data/sustainability-model";

export function SustainabilityModel() {
  return (
    <section
      id={transparencySectionIds.model}
      aria-labelledby="sustainability-model-title"
      className="bg-surface py-section-compact"
    >
      <Container>
        <SectionHeading
          headingId="sustainability-model-title"
          eyebrow="Nosso modelo"
          title="Duas frentes de atuação, um só propósito."
          description="Queremos construir uma instituição capaz de sustentar suas próprias atividades, unindo a criação responsável de pastores-alemães ao acolhimento de animais em situação de vulnerabilidade."
          align="center"
        />

        <ul className="mt-10 grid gap-10 lg:mt-12 lg:grid-cols-3 lg:gap-12">
          {sustainabilityModelItems.map(({ id, title, description, icon: Icon }) => (
            <li key={id} className="mx-auto flex w-full max-w-md flex-col items-center text-center">
              <div className="flex size-16 items-center justify-center rounded-full bg-sage">
                <Icon size={32} strokeWidth={1.5} aria-hidden="true" className="text-forest" />
              </div>

              <h3 className="mt-5 text-h4 text-balance text-forest">{title}</h3>

              <p className="mt-3 text-body leading-relaxed text-pretty text-charcoal">
                {description}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-10 rounded-panel bg-sage p-6 md:p-8 lg:mt-12 lg:p-12">
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <h3 className="text-h3 text-balance text-forest">{sustainabilityModelMessage.title}</h3>

            <p className="mt-5 max-w-reading text-body leading-relaxed text-pretty text-charcoal">
              {sustainabilityModelMessage.description}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
