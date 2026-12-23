import Image from "next/image";

import { InterviewTopics } from "@/components/commitment/interview-topics";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { commitmentSectionIds } from "@/config/routes";

export function CommitmentInterview() {
  return (
    <section
      id={commitmentSectionIds.interview}
      aria-labelledby="commitment-interview-title"
      className="bg-background py-section"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0">
            <SectionHeading
              headingId="commitment-interview-title"
              eyebrow="02 — Conhecendo a futura família"
              title="Uma conversa para construir confiança."
            />

            <p className="mt-6 max-w-reading text-lead text-heading">
              Toda grande amizade começa com a oportunidade de se conhecer.
            </p>

            <div className="mt-6 max-w-reading space-y-4 text-body text-muted">
              <p>
                Queremos ouvir sua história e compartilhar a história de quem poderá fazer parte
                dela. Esse encontro é uma oportunidade de esclarecer dúvidas, compreender
                expectativas e descobrir, juntos, se estamos diante do começo de uma nova amizade.
              </p>

              <p>
                A conversa poderá acontecer presencialmente ou por videochamada, com agendamento
                prévio e a participação de quem será responsável pelos cuidados diários do animal.
                Os demais integrantes da família também serão bem-vindos.
              </p>

              <p>
                Durante todo o encontro, você terá liberdade para fazer perguntas, conhecer nossas
                práticas e compreender os cuidados que essa nova responsabilidade envolve.
              </p>
            </div>

            <div
              data-back-to-top-avoid
              className="mt-8 max-w-reading border-l-2 border-golden pl-5"
            >
              <p className="text-body font-medium text-forest">
                Após essa conversa, será o momento de conhecer pessoalmente o animal e as
                instalações do Foster, respeitando o tempo, o conforto e a segurança de todos os
                envolvidos.
              </p>
            </div>
          </div>

          <div className="relative mx-auto aspect-[4/5] w-full max-w-lg overflow-hidden rounded-card bg-sage lg:max-w-none">
            <Image
              src="/images/commitment/interview.webp"
              alt="Profissional do Foster conversando com um casal em uma varanda das instalações da instituição."
              fill
              sizes="(min-width: 1280px) 568px, (min-width: 1024px) 45vw, (min-width: 640px) 512px, 92vw"
              className="object-cover object-center"
            />
          </div>
        </div>

        <InterviewTopics />

        <div className="mt-12 border-t border-moss/25 pt-12 lg:mt-16 lg:pt-16">
          <div data-back-to-top-avoid className="mx-auto max-w-3xl text-center">
            <h3 className="text-h3 text-balance text-forest">
              Uma decisão construída em conjunto.
            </h3>

            <div className="mt-5 space-y-4 text-body leading-relaxed text-muted">
              <p>
                Depois do encontro, nossa equipe avaliará cada história com cuidado, considerando
                também a experiência de quem acompanha o animal diariamente e as necessidades da
                futura família.
              </p>

              <p>
                Você terá tempo para refletir e receberá informações sobre o animal para consultar
                com tranquilidade. Se forem necessários novos encontros ou adaptações, poderemos
                combinar os próximos passos juntos.
              </p>
            </div>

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
