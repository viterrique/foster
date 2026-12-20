import Image from "next/image";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { facilityImages } from "@/data/facilities";
import { cn } from "@/lib/cn";

export function FacilitiesGallery() {
  return (
    <section aria-labelledby="facilities-title" className="bg-sage py-section">
      <Container>
        <SectionHeading
          headingId="facilities-title"
          eyebrow="Nossa estrutura"
          title="Um espaço pensado para cada vida."
          description="Estamos planejando ambientes que ofereçam segurança, conforto e liberdade, respeitando as necessidades de cada animal."
          align="center"
        />

        <figure className="mt-12">
          <div
            className={cn(
              "grid grid-cols-2 gap-3",
              "sm:gap-4",
              "lg:aspect-[2/1] lg:grid-cols-5 lg:grid-rows-2 lg:gap-6",
            )}
          >
            {facilityImages.map(({ id, src, alt }) => {
              const isOverview = id === "overview";

              return (
                <div
                  key={id}
                  className={cn(
                    "relative min-h-0 overflow-hidden rounded-card bg-surface",
                    isOverview
                      ? "col-span-2 aspect-[4/3] lg:col-span-3 lg:row-span-2 lg:aspect-auto"
                      : "aspect-[3/2] lg:col-span-2 lg:aspect-auto",
                  )}
                >
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    sizes={
                      isOverview
                        ? "(min-width: 1280px) 710px, (min-width: 1024px) 55vw, 92vw"
                        : "(min-width: 1280px) 466px, (min-width: 1024px) 36vw, 45vw"
                    }
                    className="object-cover"
                  />
                </div>
              );
            })}
          </div>

          <figcaption className="mt-5 text-center text-small text-muted">
            Imagens ilustrativas da estrutura planejada para o Canil Foster.
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
