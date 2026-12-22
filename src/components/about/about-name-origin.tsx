import Image from "next/image";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutSectionIds } from "@/config/routes";

export function AboutNameOrigin() {
  return (
    <section
      id={aboutSectionIds.nameOrigin}
      aria-labelledby="about-name-origin-title"
      className="bg-forest py-section-compact"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-x-16 lg:gap-y-8">
          <div className="space-y-4 lg:space-y-5">
            <SectionHeading
              headingId="about-name-origin-title"
              eyebrow="A origem do nosso nome"
              title="Por que Foster?"
              tone="inverse"
            />

            <div className="space-y-4 text-body leading-relaxed text-sage lg:space-y-5">
              <p>
                A inspiração para o nome nasceu de uma lembrança de infância, das tardes
                compartilhadas entre irmãos assistindo a{" "}
                <cite className="text-ivory">Mansão Foster para Amigos Imaginários</cite> e do
                desejo de também ter um amigo imaginário para chamar de seu.
              </p>

              <p>
                Aquela mansão, repleta de personagens, aventuras, momentos engraçados e histórias
                emocionantes, deixou lembranças que permaneceram muito além da infância.
              </p>
            </div>
          </div>

          <div className="relative mx-auto aspect-4/5 w-full max-w-lg overflow-hidden rounded-image lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <Image
              src="/images/about/name-origin.webp"
              alt="Criança sentada na grama ao lado de um pastor-alemão adulto em um jardim arborizado."
              fill
              sizes="(min-width: 1152px) 512px, (min-width: 1024px) 44vw, (min-width: 560px) 512px, 92vw"
              className="object-cover"
            />
          </div>

          <div className="space-y-4 text-body leading-relaxed text-sage lg:space-y-5">
            <p>
              Entre tantos amigos imaginários, um deles ocupava um lugar especial. Seu nome era{" "}
              <strong className="font-semibold text-ivory">Eduardo</strong>.
            </p>

            <p>
              Grande, forte e de aparência intimidadora, Eduardo era, na verdade, um amigo gentil,
              carinhoso e sensível. Havia sido imaginado por uma menina que precisava de alguém
              capaz de protegê-la, mas que também pudesse brincar e compartilhar os pequenos
              momentos da vida.
            </p>

            <p>
              Sua força era uma parte de quem ele era. Sua gentileza era o que o tornava tão
              especial.
            </p>

            <p className="border-l-2 border-golden py-2 pl-5 font-heading text-h4 font-semibold text-balance text-ivory">
              A força também pode ser gentil.
            </p>

            <p>
              Essa lembrança ajudou a construir a nossa maneira de enxergar os cães de proteção. Por
              trás da força e da capacidade de proteger, existe também um companheiro que precisa de
              carinho, respeito, convivência e cuidado.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-reading space-y-4 text-center text-body leading-relaxed text-sage lg:mt-12 lg:space-y-5">
          <p>
            A própria mansão carregava outro significado importante. Era um lugar onde amigos que
            precisavam de uma nova família podiam encontrar proteção, companhia e alegria enquanto
            aguardavam a oportunidade de pertencer novamente a um lar.
          </p>

          <p>É esse sentimento que queremos trazer para cada vida acolhida pelo Foster.</p>
        </div>

        <div className="mt-8 border-t border-ivory/20 pt-8 text-center lg:mt-12 lg:pt-12">
          <div className="mx-auto max-w-reading">
            <h3 className="font-heading text-h2 text-ivory">
              <dfn lang="en" className="not-italic">
                Foster
              </dfn>
            </h3>

            <p className="mt-2 text-small font-semibold tracking-widest text-golden uppercase">
              Verbo em inglês
            </p>

            <p className="mt-6 font-heading text-quote text-balance text-ivory italic">
              Acolher, cuidar e ajudar a crescer.
            </p>

            <div className="mt-6 space-y-4 text-body leading-relaxed text-sage">
              <p>
                No contexto do acolhimento animal, <em lang="en">foster</em> significa oferecer
                cuidados temporários a um animal até que ele encontre um lar definitivo.
              </p>

              <p>
                Foi assim que uma lembrança de infância e o desejo de acolher se encontraram em um
                mesmo nome.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
