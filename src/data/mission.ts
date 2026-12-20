import { HeartHandshake, ShieldCheck, type LucideIcon } from "lucide-react";

import { routes, type AppRoute } from "@/config/routes";

export type MissionItem = {
  title: string;
  description: string;
  image: {
    src: string;
    alt: string;
  };
  icon: LucideIcon;
  action: {
    label: string;
    href: AppRoute;
  };
};

export const missionItems = [
  {
    title: "Criação responsável",
    description:
      "Nosso objetivo é criar pastores-alemães para proteção e guarda pessoal, com atenção à saúde, ao equilíbrio comportamental e ao vínculo entre o cão e sua família.",
    image: {
      src: "/images/home/responsible-breeding.webp",
      alt: "Pastor-alemão ao lado de seu condutor em um ambiente ao ar livre.",
    },
    icon: ShieldCheck,
    action: {
      label: "Conheça os pastores",
      href: routes.shepherds,
    },
  },
  {
    title: "Acolhimento e adoção",
    description:
      "Nosso compromisso é acolher animais de todas as espécies em situação de vulnerabilidade, oferecendo cuidados, recuperação e a oportunidade de encontrar um novo lar.",
    image: {
      src: "/images/home/animal-shelter.webp",
      alt: "Cachorro e gato descansando juntos em um ambiente acolhedor.",
    },
    icon: HeartHandshake,
    action: {
      label: "Encontre um amigo",
      href: routes.shelter,
    },
  },
] as const satisfies readonly MissionItem[];
