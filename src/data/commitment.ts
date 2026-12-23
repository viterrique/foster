import {
  Clock3,
  Compass,
  HeartHandshake,
  House,
  UsersRound,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export type CommitmentStep = {
  id: string;
  title: string;
  description: string;
};

export type ScreeningCriterion = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const commitmentSteps = [
  {
    id: "screening",
    title: "Avaliação de compatibilidade",
    description:
      "Conhecemos sua rotina, suas motivações e o ambiente onde o animal viverá para entender se vocês combinam.",
  },
  {
    id: "interview",
    title: "Entrevista",
    description:
      "Conversamos sobre a personalidade e as necessidades do animal, esclarecemos dúvidas e alinhamos responsabilidades.",
  },
  {
    id: "follow-up",
    title: "Acompanhamento",
    description:
      "Continuamos por perto após a venda ou adoção, acompanhando a adaptação do animal e oferecendo orientação à sua nova família.",
  },
] as const satisfies readonly CommitmentStep[];

export const screeningCriteria = [
  {
    id: "motivation",
    title: "Motivação e propósito",
    description:
      "Queremos entender o que aproxima você desse animal, suas expectativas e o papel que ele terá em sua vida.",
    icon: Compass,
  },
  {
    id: "family",
    title: "Família e convivência",
    description:
      "Consideramos a realidade de todos que compartilharão o novo lar, incluindo crianças, outros animais e as particularidades de cada família.",
    icon: UsersRound,
  },
  {
    id: "environment",
    title: "Ambiente e segurança",
    description:
      "Avaliamos se o ambiente oferece segurança, conforto e condições adequadas às necessidades e aos comportamentos naturais de cada espécie.",
    icon: House,
  },
  {
    id: "routine",
    title: "Rotina e disponibilidade",
    description:
      "Buscamos compreender como os cuidados, as atividades e os momentos de convivência farão parte do seu dia a dia.",
    icon: Clock3,
  },
  {
    id: "financial-planning",
    title: "Planejamento financeiro",
    description:
      "Ajudamos você a conhecer os custos envolvidos e a se preparar para os cuidados cotidianos e possíveis emergências veterinárias.",
    icon: Wallet,
  },
  {
    id: "lifelong-commitment",
    title: "Compromisso para toda a vida",
    description:
      "Valorizamos a disposição para cuidar, aprender, participar do acompanhamento e buscar orientação sempre que necessário.",
    icon: HeartHandshake,
  },
] as const satisfies readonly ScreeningCriterion[];
