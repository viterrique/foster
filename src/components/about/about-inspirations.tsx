import Image from "next/image";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutInspirations } from "@/data/about-inspirations";

export function AboutInspirations() {
  return (
    <section aria-labelledby="about-inspirations-title" className="bg-background py-section">
      <Container>
        <SectionHeading
          headingId="about-inspirations-title"
          eyebrow="Nossas inspirações"
          title="As amigas que inspiraram o Foster."
          description="Cada uma, à sua maneira, deixou uma parte de si na história desse sonho."
          align="center"
          className="mx-auto max-w-3xl"
        />

        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-8 lg:mt-12 lg:grid-cols-4 lg:gap-6">
          {aboutInspirations.map(({ name, caption, image }) => (
            <li key={name}>
              <figure className="text-center">
                <div className="relative aspect-square overflow-hidden rounded-image bg-sage">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1280px) 282px, (min-width: 1024px) 23vw, 46vw"
                    className="object-cover"
                  />
                </div>

                <figcaption className="mt-5">
                  <span className="block font-heading text-h4 font-semibold text-forest">
                    {name}
                  </span>

                  <span className="mx-auto mt-2 block max-w-[24ch] text-sm leading-relaxed text-balance text-muted md:text-base">
                    {caption}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-10 max-w-reading text-center text-sm leading-relaxed text-muted italic lg:mt-12">
          As imagens são representações ilustrativas geradas por inteligência artificial e serão
          substituídas pelas fotografias originais.
        </p>
      </Container>
    </section>
  );
}
