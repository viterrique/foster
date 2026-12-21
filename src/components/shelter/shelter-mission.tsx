import { Quote } from "lucide-react";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { institution } from "@/data/institution";
import { shelterMissionItems } from "@/data/shelter-mission";

export function ShelterMission() {
  return (
    <section
      id="nossa-missao"
      aria-labelledby="shelter-mission-title"
      className="bg-sage py-section"
    >
      <Container>
        <SectionHeading
          headingId="shelter-mission-title"
          eyebrow="Nossa missão"
          title="Um lugar para cada vida."
          description="O Abrigo Foster nasceu do propósito de oferecer uma nova oportunidade a animais de qualquer espécie em situação de vulnerabilidade."
          align="center"
        />

        <p className="mx-auto mt-5 max-w-reading text-center text-body text-muted">
          Nosso compromisso é destinar os recursos provenientes da venda dos pastores-alemães à
          manutenção do canil e do abrigo, contribuindo para o cuidado e a recuperação dos animais
          acolhidos.
        </p>

        <ul className="mt-12 grid gap-8 md:grid-cols-3 lg:gap-12">
          {shelterMissionItems.map(({ id, title, description, icon: Icon }) => (
            <li
              key={id}
              className="flex items-start gap-4 md:flex-col md:items-center md:text-center"
            >
              <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-ivory">
                <Icon size={28} strokeWidth={1.75} aria-hidden="true" className="text-forest" />
              </div>

              <div>
                <h3 className="text-h4 text-forest">{title}</h3>

                <p className="mt-3 text-body text-muted">{description}</p>
              </div>
            </li>
          ))}
        </ul>

        <figure className="mt-12 flex flex-col items-center border-t border-forest/15 pt-12 text-center lg:mt-16 lg:pt-16">
          <Quote size={44} aria-hidden="true" className="fill-golden text-golden" />

          <blockquote className="mt-6 max-w-reading">
            <p className="font-heading text-quote text-forest italic">{institution.motto}</p>
          </blockquote>

          <span aria-hidden="true" className="mt-8 h-0.5 w-12 rounded-full bg-golden" />

          <figcaption className="mt-4 text-small font-semibold tracking-widest text-sage-dark uppercase">
            Lema do {institution.name}
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
