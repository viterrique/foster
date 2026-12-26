import type { Metadata } from "next";

import { SustainabilityModel } from "@/components/transparency/sustainability-model";
import { TransparencyHero } from "@/components/transparency/transparency-hero";
import { TransparencyNavigation } from "@/components/transparency/transparency-navigation";
import { ResourceAllocation } from "@/components/transparency/resource-allocation";
import { FinancialReserve } from "@/components/transparency/financial-reserve";
import { EnvironmentalSustainability } from "@/components/transparency/environmental-sustainability";
import { Accountability } from "@/components/transparency/accountability";
import { TransparencyFAQ } from "@/components/transparency/transparency-faq";
import { TransparencyDocuments } from "@/components/transparency/transparency-documents";

export const metadata: Metadata = {
  title: "Transparência | Canil Foster",
  description:
    "Conheça os planos do Canil Foster para financiar o canil e o abrigo com a venda de pastores-alemães e publicar relatórios semestrais.",
};

export default function TransparencyPage() {
  return (
    <main>
      <TransparencyHero />
      <TransparencyNavigation />
      <SustainabilityModel />
      <ResourceAllocation />
      <FinancialReserve />
      <EnvironmentalSustainability />
      <Accountability />
      <TransparencyFAQ />
      <TransparencyDocuments />
    </main>
  );
}
