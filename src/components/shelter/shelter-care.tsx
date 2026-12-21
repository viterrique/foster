import Image from "next/image";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { shelterCareItems } from "@/data/shelter-care";

export function ShelterCare() {
  return (
    <section aria-labelledby="shelter-care-title" className="bg-ivory py-section">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-x-16 lg:gap-y-8">
          <SectionHeading
            headingId="shelter-care-title"
            eyebrow="Acolhimento e recuperação"
            title="Cada animal tem seu próprio tempo."
            description="Cada animal que chega ao Foster traz consigo uma história. Nosso compromisso é oferecer um ambiente seguro, respeitar seus limites e proporcionar os cuidados necessários para que possa recuperar a saúde, a confiança e a alegria de viver."
            className="lg:col-start-2 lg:row-start-1 lg:self-end"
          />

          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-card bg-sage md:mx-auto md:max-w-lg lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:max-w-none">
            <Image
              src="/images/shelter/care.webp"
              alt="Cuidadora sentada na varanda do abrigo oferecendo a mão a um cão de pelagem preta que se aproxima para cheirá-la."
              fill
              sizes="(min-width: 1280px) 576px, (min-width: 1024px) 45vw, (min-width: 768px) 512px, 92vw"
              className="object-cover object-center"
            />
          </div>

          <ul className="space-y-8 lg:col-start-2 lg:row-start-2 lg:self-start">
            {shelterCareItems.map(({ id, title, description, icon: Icon }) => (
              <li key={id} className="flex items-start gap-4">
                <Icon
                  size={32}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="shrink-0 text-moss"
                />

                <div>
                  <h3 className="text-h4 text-heading">{title}</h3>

                  <p className="mt-2 text-body text-muted">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
