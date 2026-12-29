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

export type AdditionalContactPurpose = Exclude<ContactPurpose, PrimaryContactPurpose | "return">;

export type AdditionalContactService = {
  purpose: AdditionalContactPurpose;
  title: string;
  description: string;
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

export const additionalContactServices = [
  {
    purpose: "followUp",
    title: "Acompanhamento de animais",
    description:
      "Se você recebeu um animal do Foster, nossa equipe poderá acompanhar sua adaptação e conversar sobre seu bem-estar e sua convivência com a nova família.",
  },
  {
    purpose: "guidance",
    title: "Orientações e encaminhamentos",
    description:
      "Podemos ajudar a identificar profissionais, parceiros ou serviços adequados às necessidades do seu animal. O encaminhamento será gratuito, e eventuais serviços deverão ser combinados diretamente com o profissional responsável.",
  },
  {
    purpose: "rescue",
    title: "Solicitação de resgate",
    description:
      "Encontrou um animal em situação de vulnerabilidade? Poderemos avaliar o caso conforme nossa área de atuação e capacidade de acolhimento. A solicitação não garante o resgate e este canal não oferece atendimento emergencial.",
  },
  {
    purpose: "visit",
    title: "Visitas ao Foster",
    description:
      "Gostaria de conhecer nossas instalações e entender melhor o trabalho do Foster? As visitas dependerão de disponibilidade, das condições da nossa estrutura e de agendamento prévio.",
  },
  {
    purpose: "partnership",
    title: "Parcerias",
    description:
      "Se você representa uma empresa, clínica, instituição ou desenvolve um trabalho que possa contribuir com o bem-estar dos animais, queremos conhecer sua proposta de parceria.",
  },
  {
    purpose: "donation",
    title: "Doações e formas de apoio",
    description:
      "Conheça as necessidades atuais do Foster e consulte as formas de contribuição disponíveis para apoiar o cuidado e o acolhimento dos animais.",
  },
  {
    purpose: "careers",
    title: "Trabalhe conosco",
    description:
      "Se você compartilha nossos valores e gostaria de fazer parte da equipe do Foster, consulte as oportunidades disponíveis e saiba como apresentar seu perfil para futuras seleções.",
  },
  {
    purpose: "feedback",
    title: "Sugestões e manifestações",
    description:
      "Compartilhe uma sugestão, um elogio ou uma preocupação relacionada ao trabalho do Foster. Sua experiência pode nos ajudar a aprimorar o cuidado com os animais e o atendimento às famílias.",
  },
] as const satisfies readonly AdditionalContactService[];
