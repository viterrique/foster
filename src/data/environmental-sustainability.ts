import { Droplets, Recycle, Sun, Trees, type LucideIcon } from "lucide-react";

type EnvironmentalSustainabilityItem = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const environmentalSustainabilityItems = [
  {
    id: "energy",
    title: "Energia renovável",
    description:
      "Pretendemos avaliar a instalação de painéis solares e adotar equipamentos eficientes para reduzir o consumo de energia e os custos de funcionamento do Foster.",
    icon: Sun,
  },
  {
    id: "water",
    title: "Uso consciente da água",
    description:
      "Buscaremos reduzir desperdícios e estudar formas de captar e reaproveitar a água da chuva em atividades compatíveis com as condições de higiene e segurança do ambiente.",
    icon: Droplets,
  },
  {
    id: "waste",
    title: "Gestão de resíduos",
    description:
      "Planejamos promover a separação de materiais recicláveis, reduzir o desperdício de insumos e assegurar a destinação adequada dos resíduos gerados pelas nossas atividades.",
    icon: Recycle,
  },
  {
    id: "green-areas",
    title: "Preservação das áreas verdes",
    description:
      "Queremos preservar a vegetação e criar ambientes arborizados, com sombra natural, ventilação e espaços que favoreçam o conforto e o bem-estar dos animais.",
    icon: Trees,
  },
] as const satisfies readonly EnvironmentalSustainabilityItem[];
