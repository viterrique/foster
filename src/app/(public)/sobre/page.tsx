import type { Metadata } from "next";

import { AboutHero } from "@/components/about/about-hero";
import { AboutStory } from "@/components/about/about-story";

export const metadata: Metadata = {
  title: "Sobre o Foster | Canil Foster",
  description:
    "Conheça a história, a missão e os valores do Canil Foster, um projeto que une a criação responsável de pastores-alemães ao acolhimento e à recuperação de animais em situação de vulnerabilidade.",
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutStory />
    </main>
  );
}
