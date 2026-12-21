import type { Metadata } from "next";

import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Abrigo e adoção responsável | Canil Foster",
  description:
    "Conheça o Abrigo Foster, nossa missão de acolher e recuperar animais em situação de vulnerabilidade e o processo de adoção responsável.",
};

export default function ShelterPage() {
  return (
    <main>
      <section className="bg-ivory py-section">
        <Container>
          <header className="max-w-reading space-y-6">
            <span className="text-small font-semibold tracking-widest text-saddle-dark uppercase">
              Abrigo Foster
            </span>

            <h1 className="text-heading">Toda vida merece uma nova oportunidade.</h1>

            <p className="text-lead text-muted">
              Nossa missão é acolher animais de diferentes espécies em situação de vulnerabilidade,
              oferecer os cuidados necessários à sua recuperação e ajudá-los a encontrar uma família
              que os receba com respeito, carinho e responsabilidade.
            </p>
          </header>
        </Container>
      </section>
    </main>
  );
}
