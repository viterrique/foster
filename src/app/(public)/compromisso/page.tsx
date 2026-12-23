import type { Metadata } from "next";

import { CommitmentHero } from "@/components/commitment/commitment-hero";
import { CommitmentOverview } from "@/components/commitment/commitment-overview";
import { CommitmentScreening } from "@/components/commitment/commitment-screening";

export const metadata: Metadata = {
  title: "Compromisso Foster | Canil Foster",
  description:
    "Conheça o compromisso do Canil Foster com a triagem, a entrevista, o acompanhamento e o reacolhimento responsável dos animais vendidos ou adotados.",
};

export default function CommitmentPage() {
  return (
    <main>
      <CommitmentHero />
      <CommitmentOverview />
      <CommitmentScreening />
    </main>
  );
}
