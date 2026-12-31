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

  businessHours: null,

  specializedBusinessHours: {},

  serviceArea: null,
} as const satisfies ContactInfo;

export const socialNetworks: readonly SocialNetwork[] = [];

export const returnContactConfig = {
  invitation: "Não espere que a situação se torne insustentável. Converse conosco.",

  supportMessage:
    "Mesmo que você ainda esteja avaliando essa decisão, nossa equipe poderá conversar com você e ajudar a compreender as alternativas disponíveis.",

  priorityTitle: "Você pode nos enviar uma mensagem a qualquer momento.",

  priorityMessage:
    "Nossa equipe dará prioridade à sua solicitação e responderá assim que possível.",

  businessHoursTitle: "Horários habituais de resposta",
  
  preparingMessage:
    "O Foster ainda está em fase de implantação. Quando iniciarmos nossas atividades, você encontrará aqui os canais para solicitar o reacolhimento responsável.",

  preparingLabel: "Atendimento em preparação",

  unavailableMessage:
    "Nosso compromisso de receber seu animal de volta permanece. Estamos com uma indisponibilidade temporária nos canais de atendimento. Por favor, tente novamente em breve e mantenha o animal em segurança até conseguir contato conosco.",

  unavailableLabel: "Atendimento temporariamente indisponível",
} as const;

export const contactReturnContent = {
  eyebrow: "Reacolhimento responsável",

  title: "Nossos portões estarão sempre abertos.",

  description:
    "Sabemos que a vida pode mudar de maneiras inesperadas. Se você não puder mais cuidar de um animal adquirido ou adotado no Foster, queremos ajudar a encontrar um caminho seguro para ele.",

  reassurance: "Você poderá conversar conosco com privacidade, respeito e sem julgamentos.",

  commitmentLinkLabel: "Conheça nosso compromisso de reacolhimento",
} as const;
