import { routes, type AppRoute } from "@/config/routes";
import type { AnimalPurpose } from "@/types/animal";

export type FeaturedAnimalsContent = {
  headingId: string;
  eyebrow: string;
  title: string;
  description: string;
  action: {
    label: string;
    href: AppRoute;
  };
};

export const featuredAnimalsContent = {
  sale: {
    headingId: "featured-shepherds-title",
    eyebrow: "Criação responsável",
    title: "Conheça nossos pastores alemães",
    description: "Companheiros leais, preparados para proteger e fazer parte da sua família.",
    action: {
      label: "Ver todos os pastores",
      href: routes.shepherds,
    },
  },

  adoption: {
    headingId: "featured-shelter-title",
    eyebrow: "Acolhimento e adoção",
    title: "Amigos à espera de um lar",
    description:
      "Cada um deles tem uma história e a oportunidade de começar um novo capítulo ao seu lado.",
    action: {
      label: "Conhecer o abrigo",
      href: routes.shelter,
    },
  },
} as const satisfies Record<AnimalPurpose, FeaturedAnimalsContent>;
