import Image from "next/image";

import { FollowUpTimeline } from "@/components/commitment/follow-up-timeline";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { commitmentSectionIds } from "@/config/routes";

export function CommitmentFollowUp() {
  return (
    <section
      id={commitmentSectionIds.followUp}
      aria-labelledby="commitment-follow-up-title"
      className="bg-ivory py-section"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0 lg:order-2">
            <SectionHeading
              headingId="commitment-follow-up-title"
              eyebrow="03 — Acompanhamento"
              title="Continuamos fazendo parte dessa história."
            />

            <p className="mt-6 max-w-reading text-lead text-heading">
              A chegada a um novo lar marca o começo de uma amizade que poderá durar muitos anos.
            </p>

            <div className="mt-6 max-w-reading space-y-4 text-body text-muted">
              <p>
                Durante esse caminho, haverá descobertas, aprendizados, desafios e momentos que
                merecem ser celebrados. Queremos estar por perto em cada uma dessas fases.
              </p>

              <p>
                Tanto na aquisição de um pastor-alemão quanto na adoção de um animal acolhido, nossa
                equipe acompanhará a adaptação à nova rotina, oferecendo orientações e ouvindo as
                experiências de cada família.
              </p>

              <p>
                Sempre que possível, esse contato será feito por alguém que já conhece o animal, sua
                personalidade, seus hábitos e as particularidades da sua história.
              </p>
            </div>

            <div
              data-back-to-top-avoid
              className="mt-8 max-w-reading border-l-2 border-golden pl-5"
            >
              <p className="text-body font-medium text-forest">
                Queremos que você se sinta à vontade para compartilhar tanto as conquistas quanto as
                dificuldades, com a certeza de que será recebido com respeito, compreensão e sem
                julgamentos.
              </p>
            </div>
          </div>

          <div className="relative mx-auto aspect-[4/5] w-full max-w-lg overflow-hidden rounded-card bg-sage lg:order-1 lg:max-w-none">
            <Image
              src="/images/commitment/follow-up.webp"
              alt="Cachorro descansando no colo de sua tutora durante uma tarde em família."
              fill
              sizes="(min-width: 1280px) 568px, (min-width: 1024px) 45vw, (min-width: 640px) 512px, 92vw"
              className="object-cover object-center"
            />
          </div>
        </div>

        <FollowUpTimeline />

        <div className="mt-12 border-t border-moss/25 pt-12 lg:mt-16 lg:pt-16">
          <div data-back-to-top-avoid className="mx-auto max-w-3xl text-center">
            <h3 className="text-h3 text-balance text-forest">
              Sempre que precisar, estaremos por perto.
            </h3>

            <div className="mt-5 space-y-4 text-body leading-relaxed text-muted">
              <p>
                O acompanhamento periódico e as orientações gerais de adaptação serão gratuitos.
                Quando houver necessidade de atendimento especializado, poderemos orientar a família
                sobre os serviços disponíveis e indicar profissionais de confiança.
              </p>

              <p>
                Você poderá nos procurar mesmo entre os contatos programados. Se alguma dificuldade
                surgir, queremos conversar sobre ela e buscar juntos o melhor caminho para todos.
              </p>
            </div>

            <p className="mt-6 text-lead text-balance text-forest">
              Porque, mesmo depois de atravessar nossos portões, cada vida continuará fazendo parte
              da nossa história.
            </p>

            <span
              aria-hidden="true"
              className="mx-auto mt-8 block h-0.5 w-12 rounded-full bg-golden"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
