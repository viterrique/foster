import type { Metadata } from "next";

import { ShelterHero } from "@/components/shelter/shelter-hero";
import { ShelterMission } from "@/components/shelter/shelter-mission";
import { ShelterCare } from "@/components/shelter/shelter-care";
import { ShelterCatalog } from "@/components/shelter/shelter-catalog";
import { AdoptionProcess } from "@/components/shelter/adoption-process";

export const metadata: Metadata = {
  title: "Abrigo e adoção responsável | Canil Foster",
  description:
    "Conheça o Abrigo Foster, nossa missão de acolher e recuperar animais em situação de vulnerabilidade e o processo de adoção responsável.",
};

export default function ShelterPage() {
  return (
    <main>
      <ShelterHero />
      <ShelterMission />
      <ShelterCare />
      <ShelterCatalog />
      <AdoptionProcess />
    </main>
  );
}
