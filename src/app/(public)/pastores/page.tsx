import type { Metadata } from "next";

import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Pastores-alemães | Canil Foster",
  description:
    "Conheça os pastores-alemães do Canil Foster, nossa filosofia de criação responsável e o processo de aquisição e acompanhamento dos cães.",
};

export default function ShepherdsPage() {
  return (
    <main>
      <section className="bg-ivory py-section">
        <Container>
          <header className="max-w-reading space-y-6">
            <span className="text-small font-semibold tracking-widest text-saddle-dark uppercase">
              Nossa criação
            </span>

            <h1 className="text-heading">Pastores-alemães</h1>

            <p className="text-lead text-muted">
              Conheça nossa criação responsável de pastores-alemães para proteção e guarda pessoal,
              fundamentada no respeito, no equilíbrio e no bem-estar de cada cão.
            </p>
          </header>
        </Container>
      </section>
    </main>
  );
}
