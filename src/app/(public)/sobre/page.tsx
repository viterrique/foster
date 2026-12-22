import type { Metadata } from "next";

import { AboutHero } from "@/components/about/about-hero";
import { AboutStory } from "@/components/about/about-story";
import { AboutInspirations } from "@/components/about/about-inspirations";
import { AboutNameOrigin } from "@/components/about/about-name-origin";
import { AboutPurpose } from "@/components/about/about-purpose";
import { AboutPrinciples } from "@/components/about/about-principles";
import { AboutMotto } from "@/components/about/about-motto";
import { AboutSustainability } from "@/components/about/about-sustainability";
import { AboutFacilities } from "@/components/about/about-facilities";
import { AboutTeam } from "@/components/about/about-team";
import { AboutNavigation } from "@/components/about/about-navigation";

export const metadata: Metadata = {
  title: "Sobre o Foster | Canil Foster",
  description:
    "Conheça a história, a missão e os valores do Canil Foster, um projeto que une a criação responsável de pastores-alemães ao acolhimento e à recuperação de animais em situação de vulnerabilidade.",
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutNavigation />
      <AboutStory />
      <AboutInspirations />
      <AboutNameOrigin />
      <AboutPurpose />
      <AboutPrinciples />
      <AboutMotto />
      <AboutSustainability />
      <AboutFacilities />
      <AboutTeam />
    </main>
  );
}
