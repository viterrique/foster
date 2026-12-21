import Image from "next/image";
import { Heart } from "lucide-react";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { responsibleBreedingItems } from "@/data/responsible-breeding";

export function ResponsibleBreeding() {
  return (
    <section aria-labelledby="responsible-breeding-title" className="bg-ivory py-section">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-x-16 lg:gap-y-8">
          <SectionHeading
            headingId="responsible-breeding-title"
            eyebrow="Criação responsável"
            title="Cuidado em cada etapa da vida."
            description="No Foster, acreditamos que a criação responsável começa antes do nascimento e continua por toda a vida. Nosso compromisso é respeitar a individualidade de cada cão, proporcionando condições para seu desenvolvimento físico, emocional e social."
            className="lg:col-start-2 lg:row-start-1 lg:self-end"
          />

          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-card bg-sage md:mx-auto md:max-w-lg lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:max-w-none">
            <Image
              src="/images/shepherds/responsible-breeding.webp"
              alt="Cuidador interagindo com um pastor-alemão jovem em uma área gramada."
              fill
              sizes="(min-width: 1280px) 576px, (min-width: 1024px) 45vw, (min-width: 768px) 512px, 92vw"
              className="object-cover object-center"
            />
          </div>

          <ul className="space-y-8 lg:col-start-2 lg:row-start-2 lg:self-start">
            {responsibleBreedingItems.map(({ id, title, description, icon: Icon }) => (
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

        <div className="mt-12 flex flex-col items-start gap-5 rounded-card bg-sage p-6 md:flex-row md:gap-6 md:p-8 lg:mt-16">
          <Heart size={36} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-forest" />

          <div>
            <h3 className="text-h4 text-heading">Cada pastor ajuda a cuidar de outras vidas.</h3>

            <p className="mt-3 text-body text-charcoal">
              Nosso compromisso é destinar os recursos da venda dos pastores-alemães à manutenção do
              canil e do abrigo, contribuindo para o acolhimento, a recuperação e a adoção
              responsável de animais de diferentes espécies.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
