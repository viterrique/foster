import { Dog, MessagesSquare, PawPrint, type LucideIcon } from "lucide-react";

import { routes, type AppRoute } from "@/config/routes";

import type { ContactPurpose } from "@/types/contact";

export type PrimaryContactPurpose = Extract<ContactPurpose, "acquisition" | "adoption" | "general">;

export type ContactService = {
  purpose: PrimaryContactPurpose;
  title: string;
  description: string;
  icon: LucideIcon;
  relatedLink: {
    label: string;
    href: AppRoute;
  };
};

export const primaryContactServices = [
  {
    purpose: "acquisition",
    title: "Aquisição responsável",
    description:
      "Conheça nossos pastores-alemães e esclareça suas dúvidas sobre disponibilidade, características e etapas da aquisição responsável.",
    icon: Dog,
    relatedLink: {
      label: "Conhecer os pastores",
      href: routes.shepherds,
    },
  },

  {
    purpose: "adoption",
    title: "Adoção responsável",
    description:
      "Conheça os animais que procuram uma família e saiba como funciona o processo de adoção e a adaptação ao novo lar.",
    icon: PawPrint,
    relatedLink: {
      label: "Conhecer os animais",
      href: routes.shelter,
    },
  },

  {
    purpose: "general",
    title: "Dúvidas gerais",
    description:
      "Converse conosco sobre o Foster, nossas iniciativas ou outros assuntos que não estejam entre as opções de atendimento.",
    icon: MessagesSquare,
    relatedLink: {
      label: "Conhecer o Foster",
      href: routes.about,
    },
  },
] as const satisfies readonly ContactService[];
