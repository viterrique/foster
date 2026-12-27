import type { ContactInfo, SocialNetwork } from "@/types/contact";

export const contactConfig = {
  channels: {
    whatsapp: {
      status: "preparing",
      value: null,
    },

    email: {
      status: "preparing",
      value: null,
    },

    instagram: {
      status: "preparing",
      value: null,
    },
  },

  location: null,
} as const satisfies ContactInfo;

export const socialNetworks: readonly SocialNetwork[] = [];

export const returnContactConfig = {
  invitation: "Não espere que a situação se torne insustentável. Converse conosco.",

  supportMessage:
    "Mesmo que você ainda esteja avaliando essa decisão, nossa equipe poderá conversar com você e ajudar a compreender as alternativas disponíveis.",

  preparingMessage:
    "O Foster ainda está em fase de implantação. Quando iniciarmos nossas atividades, você encontrará aqui os canais para solicitar o reacolhimento responsável.",

  preparingLabel: "Atendimento em preparação",

  unavailableMessage:
    "Nosso compromisso de receber seu animal de volta permanece. Estamos com uma indisponibilidade temporária nos canais de atendimento. Por favor, tente novamente em breve e mantenha o animal em segurança até conseguir contato conosco.",

  unavailableLabel: "Atendimento temporariamente indisponível",
} as const;
