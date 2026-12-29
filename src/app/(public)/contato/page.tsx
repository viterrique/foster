import type { Metadata } from "next";

import { ContactHero } from "@/components/contact/contact-hero";

export const metadata: Metadata = {
  title: "Contato | Canil Foster",
  description:
    "Conheça os canais de atendimento do Canil Foster e encontre orientações sobre aquisição, adoção, reacolhimento responsável e visitas.",
};

export default function ContactPage() {
  return (
    <main>
      <ContactHero />
    </main>
  );
}
