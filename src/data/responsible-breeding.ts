import { HeartPulse, UsersRound, HandHeart, type LucideIcon } from "lucide-react";

type ResponsibleBreedingItem = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const responsibleBreedingItems = [
  {
    id: "health",
    title: "Saúde e bem-estar",
    description:
      "Priorizamos o acompanhamento veterinário, a alimentação adequada e ambientes seguros, respeitando as necessidades de cada fase da vida.",
    icon: HeartPulse,
  },
  {
    id: "socialization",
    title: "Socialização",
    description:
      "Valorizamos experiências positivas e graduais com pessoas, animais e diferentes ambientes, sempre respeitando o ritmo de cada cão.",
    icon: UsersRound,
  },
  {
    id: "behavior",
    title: "Desenvolvimento comportamental",
    description:
      "Defendemos uma educação baseada em confiança, respeito e reforço positivo, considerando o temperamento e as aptidões individuais de cada pastor.",
    icon: HandHeart,
  },
] as const satisfies readonly ResponsibleBreedingItem[];
