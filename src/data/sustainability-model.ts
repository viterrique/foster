import { Dog, HeartHandshake, Landmark, type LucideIcon } from "lucide-react";

type SustainabilityModelItem = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const sustainabilityModelItems = [
  {
    id: "breeding",
    title: "Criação responsável",
    description:
      "A criação e a venda responsável de pastores-alemães serão a principal fonte de recursos do Foster, respeitando a saúde, o temperamento e as necessidades individuais de cada animal.",
    icon: Dog,
  },
  {
    id: "management",
    title: "Gestão sustentável",
    description:
      "Os recursos serão destinados à manutenção do canil e do abrigo, à valorização da equipe e à formação de uma reserva financeira para garantir a continuidade das atividades.",
    icon: Landmark,
  },
  {
    id: "care",
    title: "Acolhimento e cuidado",
    description:
      "O modelo permitirá acolher animais em situação de vulnerabilidade, oferecer os cuidados necessários à sua recuperação e prepará-los para encontrar uma nova família.",
    icon: HeartHandshake,
  },
] as const satisfies readonly SustainabilityModelItem[];

export const sustainabilityModelMessage = {
  title: "O bem-estar animal vem em primeiro lugar.",
  description:
    "A sustentabilidade do Foster deverá respeitar os limites físicos e emocionais dos animais. Nenhuma necessidade financeira deverá justificar a reprodução excessiva, a redução da qualidade dos cuidados ou decisões que coloquem em risco o bem-estar de uma vida.",
} as const;
