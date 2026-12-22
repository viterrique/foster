import Image from "next/image";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { facilityImages } from "@/data/facilities";
import { aboutSectionIds } from "@/config/routes";

export function AboutFacilities() {
  return (
    <section
      id={aboutSectionIds.facilities}
      aria-labelledby="about-facilities-title"
      className="bg-background py-section-compact"
    >
      <Container>
        <SectionHeading
          headingId="about-facilities-title"
          eyebrow="Nossa estrutura"
          title="Um lugar para viver bem."
          description="Mais do que o tamanho das instalações, queremos priorizar a qualidade de vida de cada animal que passar pelo Foster."
          align="center"
          className="mx-auto max-w-3xl"
        />

        <ul className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-3 lg:gap-6 xl:gap-8">
          {facilityImages.map(({ id, src, alt, title, description }) => (
            <li
              key={id}
              className="grid gap-5 md:grid-cols-2 md:items-center md:gap-8 lg:flex lg:flex-col lg:items-stretch lg:gap-6"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-image bg-sage">
                <Image
                  src={src}
                  alt={alt}
                  fill
                  sizes="(min-width: 1280px) 379px, (min-width: 1024px) 30vw, (min-width: 768px) 45vw, 92vw"
                  className="object-cover"
                />
              </div>

              <div>
                <h3 className="text-h4 text-balance text-forest">{title}</h3>

                <p className="mt-3 text-body leading-relaxed text-charcoal">{description}</p>
              </div>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-8 max-w-reading text-center text-sm leading-relaxed text-muted italic lg:mt-10">
          As imagens são representações conceituais geradas por inteligência artificial. As
          instalações do Canil Foster ainda estão em fase de planejamento.
        </p>
      </Container>
    </section>
  );
}
