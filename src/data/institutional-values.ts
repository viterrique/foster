import {
  Heart,
  HeartPulse,
  Infinity as InfinityIcon,
  Scale,
  Sprout,
  Users,
  type LucideIcon,
} from "lucide-react";

type InstitutionalValue = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const institutionalValues = [
  {
    id: "respect",
    title: "Respeito à vida",
    description:
      "Toda vida merece dignidade, independentemente de sua espécie, raça, idade ou condição.",
    icon: Heart,
  },
  {
    id: "animal-welfare",
    title: "Bem-estar animal",
    description: "A saúde física e emocional de cada animal deve orientar nossas decisões.",
    icon: HeartPulse,
  },
  {
    id: "lifelong-responsibility",
    title: "Responsabilidade vitalícia",
    description:
      "Nosso compromisso permanece após a venda ou adoção, com acompanhamento e portas abertas para o reacolhimento.",
    icon: InfinityIcon,
  },
  {
    id: "ethics",
    title: "Ética e transparência",
    description: "Agir com honestidade em nossas relações, decisões e na destinação dos recursos.",
    icon: Scale,
  },
  {
    id: "people",
    title: "Valorização das pessoas",
    description: "Respeitar e reconhecer quem dedica seu trabalho ao cuidado dos animais.",
    icon: Users,
  },
  {
    id: "sustainability",
    title: "Sustentabilidade",
    description:
      "Respeitar nossos limites para garantir a continuidade dos cuidados e dos compromissos assumidos.",
    icon: Sprout,
  },
] as const satisfies readonly InstitutionalValue[];
