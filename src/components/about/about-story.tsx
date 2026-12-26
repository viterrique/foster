import { Quote } from "lucide-react";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutSectionIds } from "@/config/routes";

export function AboutStory() {
  return (
    <section
      id={aboutSectionIds.story}
      aria-labelledby="about-story-title"
      className="bg-surface py-section-compact"
    >
      <Container>
        <SectionHeading
          headingId="about-story-title"
          eyebrow="Nossa história"
          title="Tudo começou com o amor pelos animais."
          description="A história do Foster começa muito antes de seus primeiros portões."
          align="center"
          className="mx-auto max-w-3xl"
        />

        <div className="mx-auto mt-8 max-w-reading space-y-4 text-body leading-relaxed text-charcoal lg:mt-10 lg:space-y-5">
          <p>
            Começa nas lembranças de uma infância compartilhada com{" "}
            <strong className="font-semibold text-forest">Cocota</strong>, uma papagaia que fez
            parte da família durante muitos anos, e no desejo de um dia ter um cachorro para chamar
            de amigo.
          </p>

          <p>
            Anos mais tarde, a convivência com os gatos da família trouxe a oportunidade de
            descobrir outras formas de carinho, amizade e companheirismo.
          </p>

          <p>Mas foi em uma rua escura que uma pequena vida mudaria essa história.</p>

          <p>
            Uma filhotinha de aproximadamente um mês atravessava a rua quando um latido baixinho,
            quase despercebido junto aos pés de quem caminhava por ali, chamou a atenção de quem
            viria a resgatá-la.
          </p>

          <p className="font-heading text-h4 font-semibold text-forest">Seu nome era Bibi.</p>

          <p>
            Durante três anos, Bibi compartilhou as alegrias e a rotina de uma família. Sua partida
            precoce, em consequência da doença do carrapato, deixou uma saudade imensa e um vazio
            difícil de compreender.
          </p>

          <p>
            Foi nesse período que duas novas companheiras ajudaram a transformar os dias difíceis.
          </p>

          <p className="font-heading text-h4 font-semibold text-forest">Zara e Gata.</p>

          <p>
            Primeiro veio Zara, uma cachorrinha sem raça definida, com traços de pastor-alemão e uma
            alegria capaz de devolver o sorriso mesmo nos dias mais difíceis.
          </p>

          <p>
            Um mês depois, chegou Gata, filha de uma gatinha acolhida pela família, cuja chegada já
            era aguardada havia algum tempo.
          </p>

          <p>
            Apesar de menor e de ter chegado depois, Gata assumiu o papel de irmã mais velha, com
            direito a algumas doses de mau humor e muita autoridade. Zara, por sua vez, encontrou
            uma de suas atividades favoritas em provocar a irmã e convidá-la para brincar, nem
            sempre com sucesso.
          </p>

          <p>
            É Gata quem acorda a família todas as manhãs, quem, ao final do dia, faz questão de
            avisar que chegou a hora de dormir e quem protege a casa na ausência dos outros.
          </p>

          <p>
            Entre passeios, brincadeiras, pequenas implicâncias e os rituais de cada dia, as duas
            ajudaram a tornar a saudade de Bibi um pouco mais leve.
          </p>

          <p>
            Foi também a convivência com Zara que despertou uma admiração especial pelos
            pastores-alemães e o desejo de compreender melhor seu comportamento, sua inteligência e
            sua capacidade de unir proteção e companheirismo.
          </p>

          <p>
            Aos poucos, essas experiências começaram a dar forma ao sonho que hoje chamamos de
            Foster.
          </p>
        </div>

        <figure className="mx-auto mt-8 flex max-w-reading flex-col items-center text-center lg:mt-12">
          <Quote size={44} aria-hidden="true" className="fill-golden text-golden" />

          <blockquote className="mt-6">
            <p className="font-heading text-quote text-balance text-forest italic">
              Às vezes, acreditamos que somos nós quem acolhemos os animais, até percebermos que
              eles também nos acolhem.
            </p>
          </blockquote>

          <span aria-hidden="true" className="mt-8 h-0.5 w-12 rounded-full bg-golden" />
        </figure>
      </Container>
    </section>
  );
}
