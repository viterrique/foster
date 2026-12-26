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
    "Conheça o modelo de sustentabilidade do Canil Foster, a destinação planejada dos recursos da venda dos pastores-alemães e nosso compromisso com a transparência na gestão do canil e do abrigo.",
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
