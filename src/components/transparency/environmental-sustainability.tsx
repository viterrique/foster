import Image from "next/image";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { transparencySectionIds } from "@/config/routes";
import { environmentalSustainabilityItems } from "@/data/environmental-sustainability";
import { cn } from "@/lib/cn";

export function EnvironmentalSustainability() {
  return (
    <section
      id={transparencySectionIds.environment}
      aria-labelledby="environmental-sustainability-title"
      className="bg-ivory py-section-compact"
    >
      <Container>
        <div className={cn("grid gap-8", "lg:grid-cols-2 lg:items-center lg:gap-x-16 lg:gap-y-8")}>
          <SectionHeading
            data-back-to-top-avoid
            headingId="environmental-sustainability-title"
            eyebrow="Sustentabilidade ambiental"
            title="Cuidar da vida também é cuidar do ambiente."
            description="Queremos construir um espaço onde o cuidado com os animais caminhe junto com o respeito à natureza, buscando reduzir o impacto ambiental das nossas atividades e utilizar os recursos naturais de forma consciente."
            className="lg:col-start-2 lg:row-start-1 lg:self-end"
          />

          <figure
            data-back-to-top-avoid
            className={cn(
              "w-full md:mx-auto md:max-w-lg",
              "lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:max-w-none",
            )}
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-sage">
              <Image
                src="/images/transparency/environment.webp"
                alt="Pastor-alemão e cachorro sem raça definida em uma área arborizada, com as instalações planejadas do Foster e painéis solares ao fundo."
                fill
                sizes="(min-width: 1280px) 568px, (min-width: 1024px) 45vw, (min-width: 768px) 512px, 92vw"
                className="object-cover object-center"
              />
            </div>

            <figcaption className="mt-3 text-center text-small text-balance text-muted">
              Imagem conceitual das instalações planejadas para o Foster.
            </figcaption>
          </figure>

          <ul className="space-y-6 lg:col-start-2 lg:row-start-2 lg:self-start">
            {environmentalSustainabilityItems.map(({ id, title, description, icon: Icon }) => (
              <li key={id} data-back-to-top-avoid className="flex items-start gap-4">
                <Icon
                  size={32}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="shrink-0 text-moss"
                />

                <div className="min-w-0">
                  <h3 className="text-h4 text-balance text-forest">{title}</h3>

                  <p className="mt-2 text-body leading-relaxed text-pretty text-charcoal">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
