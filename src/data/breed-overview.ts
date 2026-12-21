import {
  Brain,
  Footprints,
  HeartHandshake,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

type BreedOverviewItem = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const breedOverviewItems = [
  {
    id: "intelligence",
    title: "Inteligência",
    description:
      "O pastor-alemão costuma demonstrar facilidade de aprendizado e precisa de estímulos mentais e atividades que desafiem suas habilidades.",
    icon: Brain,
  },
  {
    id: "companionship",
    title: "Companheirismo",
    description:
      "A convivência próxima, o respeito e a confiança ajudam a construir vínculos duradouros entre o cão e sua família.",
    icon: HeartHandshake,
  },
  {
    id: "physical-activity",
    title: "Atividade física",
    description:
      "Passeios, brincadeiras e exercícios adequados à idade e às condições de saúde fazem parte de uma rotina equilibrada.",
    icon: Footprints,
  },
  {
    id: "socialization",
    title: "Socialização",
    description:
      "Experiências positivas e graduais com pessoas, animais e ambientes contribuem para o desenvolvimento de um cão mais seguro.",
    icon: UsersRound,
  },
] as const satisfies readonly BreedOverviewItem[];