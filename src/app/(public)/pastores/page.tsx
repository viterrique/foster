import type { Metadata } from "next";

import { BreedOverview } from "@/components/shepherds/breed-overview";
import { ShepherdsHero } from "@/components/shepherds/shepherds-hero";

export const metadata: Metadata = {
  title: "Pastores-alemães | Canil Foster",
  description:
    "Conheça os pastores-alemães do Canil Foster, nossa filosofia de criação responsável e o processo de aquisição e acompanhamento dos cães.",
};

export default function ShepherdsPage() {
  return (
    <main>
      <ShepherdsHero />
      <BreedOverview />
    </main>
  );
}
