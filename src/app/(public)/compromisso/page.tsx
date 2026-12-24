import type { Metadata } from "next";

import { CommitmentHero } from "@/components/commitment/commitment-hero";
import { CommitmentOverview } from "@/components/commitment/commitment-overview";
import { CommitmentScreening } from "@/components/commitment/commitment-screening";
import { CommitmentInterview } from "@/components/commitment/commitment-interview";
import { CommitmentFollowUp } from "@/components/commitment/commitment-follow-up";
import { CommitmentReturn } from "@/components/commitment/commitment-return";
import { CommitmentNavigation } from "@/components/commitment/commitment-navigation";

export const metadata: Metadata = {
  title: "Compromisso Foster | Canil Foster",
  description:
    "Conheça o compromisso do Canil Foster com a avaliação de compatibilidade, a entrevista, o acompanhamento e o reacolhimento responsável dos animais vendidos ou adotados.",
};

export default function CommitmentPage() {
  return (
    <main>
      <CommitmentHero />
      <CommitmentNavigation />
      <CommitmentOverview />
      <CommitmentScreening />
      <CommitmentInterview />
      <CommitmentFollowUp />
      <CommitmentReturn />
    </main>
  );
}
