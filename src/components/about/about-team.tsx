import Image from "next/image";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { teamAreas, teamCommitments } from "@/data/about-team";
import { aboutSectionIds } from "@/config/routes";

export function AboutTeam() {
  return (
    <section
      id={aboutSectionIds.team}
      aria-labelledby="about-team-title"
      className="bg-surface py-section-compact"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-x-16 lg:gap-y-6">
          <SectionHeading
            headingId="about-team-title"
            eyebrow="Nossa equipe"
            title="Quem cuida também importa."
            className="items-center text-center lg:col-start-2 lg:items-start lg:text-left"
          />

          <figure className="mx-auto w-full max-w-lg lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <div className="relative aspect-4/5 overflow-hidden rounded-image bg-sage">
              <Image
                src="/images/about/team.webp"
                alt="Dois profissionais interagindo com um pastor-alemão e um cão caramelo em um jardim arborizado."
                fill
                sizes="(min-width: 1152px) 512px, (min-width: 1024px) 44vw, (min-width: 560px) 512px, 92vw"
                className="object-cover"
              />
            </div>

            <figcaption className="mt-4 text-center text-sm leading-relaxed text-muted italic">
              Imagem conceitual gerada por inteligência artificial. A equipe do Canil Foster ainda
              está em fase de planejamento.
            </figcaption>
          </figure>

          <div className="mx-auto max-w-reading space-y-4 text-body leading-relaxed text-charcoal lg:col-start-2 lg:space-y-5">
            <p>
              Acreditamos que oferecer uma vida digna aos animais começa pelo respeito às pessoas
              que dedicam seu tempo, conhecimento e trabalho a eles.
            </p>

            <p>
              Queremos construir uma equipe que compartilhe o amor pelos animais e que reconheça em
              cada um deles uma vida com necessidades, sentimentos e uma história própria.
            </p>

            <p>
              Nossa intenção é começar com uma equipe integrada, capaz de compartilhar conhecimentos
              e responsabilidades entre o canil e o abrigo, contando também com parceiros
              especializados. Conforme o Foster crescer, queremos desenvolver e especializar nossas
              áreas de atuação.
            </p>

            <p>
              Para nós, liderar também significa ouvir. Queremos construir um ambiente em que cada
              profissional tenha liberdade para contribuir, compartilhar experiências e participar
              das decisões que afetam seu trabalho e o bem-estar dos animais.
            </p>

            <p className="border-l-2 border-golden py-2 pl-5 font-heading text-h4 font-semibold text-balance text-forest">
              Nenhuma vida deve ser tratada como um objeto ou reduzida ao seu valor comercial.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-forest/15 pt-8 lg:mt-12 lg:pt-12">
          <SectionHeading
            as="h3"
            eyebrow="Áreas de atuação"
            title="Diferentes áreas, um só compromisso."
            description="Estas são as áreas que planejamos reunir para atender às necessidades do canil e do abrigo."
            align="center"
            className="mx-auto max-w-3xl"
          />

          <ul className="mx-auto mt-8 grid max-w-5xl gap-x-12 gap-y-6 md:grid-cols-2 lg:mt-10 lg:gap-y-8">
            {teamAreas.map(({ id, title, description, icon: Icon }) => (
              <li key={id} className="flex items-start gap-4 md:gap-5">
                <Icon
                  size={36}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="shrink-0 text-saddle"
                />

                <div className="min-w-0">
                  <h4 className="text-h4 text-balance text-forest">{title}</h4>

                  <p className="mt-2 text-body leading-relaxed text-charcoal">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 rounded-panel bg-sage px-6 py-8 md:px-10 lg:mt-12 lg:px-14 lg:py-10">
          <h3 className="text-center text-h3 text-balance text-forest">Cuidar de quem cuida</h3>

          <ul className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-8">
            {teamCommitments.map(({ id, title, description, icon: Icon }) => (
              <li key={id} className="flex flex-col items-center text-center">
                <Icon size={40} strokeWidth={1.5} aria-hidden="true" className="text-saddle-dark" />

                <h4 className="mt-4 text-h4 text-balance text-forest">{title}</h4>

                <p className="mt-3 max-w-reading text-body leading-relaxed text-charcoal">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
