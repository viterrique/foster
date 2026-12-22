import type { Metadata } from "next";

import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Compromisso Foster | Canil Foster",
  description:
    "Conheça o compromisso do Canil Foster com a triagem, a entrevista, o acompanhamento e o reacolhimento responsável dos animais vendidos ou adotados.",
};

export default function CommitmentPage() {
  return (
    <main>
      <section aria-labelledby="commitment-title" className="bg-ivory py-section">
        <Container>
          <div className="mx-auto max-w-reading text-center">
            <p className="text-small font-semibold tracking-widest text-saddle-dark uppercase">
              Compromisso Foster
            </p>

            <h1
              id="commitment-title"
              className="mt-4 text-balance text-heading max-[430px]:text-[clamp(2rem,10vw,2.625rem)]"
            >
              Uma responsabilidade para toda a vida.
            </h1>

            <p className="mt-6 text-lead text-muted">
              Nosso compromisso começa antes da chegada de um animal à sua nova família e continua
              por toda a sua vida. Cada história merece cuidado, respeito e a segurança de sempre
              ter para onde voltar.
            </p>
          </div>
        </Container>
      </section>
    </main>
  );
}
