import type { Metadata } from "next";

import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Contato | Canil Foster",
  description:
    "Conheça os canais de atendimento do Canil Foster e encontre orientações sobre aquisição, adoção, reacolhimento responsável e visitas.",
};

export default function ContactPage() {
  return (
    <main>
      <section aria-labelledby="contact-hero-title" className="bg-ivory py-section">
        <Container>
          <p className="text-small font-semibold tracking-widest text-saddle-dark uppercase">
            Contato
          </p>

          <h1
            id="contact-hero-title"
            className="mt-4 text-balance text-heading max-[430px]:text-[clamp(2rem,10vw,2.625rem)] lg:text-[clamp(3rem,4.5vw,4rem)]"
          >
            Vamos conversar?
          </h1>

          <p className="mt-6 max-w-reading text-lead text-pretty text-heading">
            Seja para conhecer nossos pastores-alemães, oferecer um novo lar a um animal ou buscar
            orientação para um reacolhimento, queremos que você encontre aqui o apoio de que
            precisa.
          </p>

          <p className="mt-4 max-w-reading text-pretty text-muted">
            O Foster está em fase de implantação. Nossos canais oficiais de atendimento estão sendo
            preparados e serão disponibilizados nesta página.
          </p>
        </Container>
      </section>
    </main>
  );
}
