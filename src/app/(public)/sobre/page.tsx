import type { Metadata } from "next";

import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Sobre o Foster | Canil Foster",
  description:
    "Conheça a história, a missão e os valores do Canil Foster, um projeto que une a criação responsável de pastores-alemães ao acolhimento e à recuperação de animais em situação de vulnerabilidade.",
};

export default function AboutPage() {
  return (
    <main>
      <section aria-labelledby="about-hero-title" className="bg-ivory py-section">
        <Container>
          <header className="max-w-reading space-y-6">
            <p className="text-small font-semibold tracking-widest text-saddle-dark uppercase">
              Sobre o Foster
            </p>

            <h1 id="about-hero-title" className="text-balance text-heading">
              Um lugar para cada amigo.
            </h1>

            <p className="text-lead text-muted">
              O Canil Foster nasceu do sonho de unir a criação responsável de pastores-alemães ao
              acolhimento de animais em situação de vulnerabilidade, oferecendo cuidado, respeito e
              novas oportunidades a cada vida que passar por nossos portões.
            </p>
          </header>
        </Container>
      </section>
    </main>
  );
}
