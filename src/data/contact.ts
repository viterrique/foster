import { getAvailableContactValue } from "@/lib/contact-channel";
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

/**
 * Compatibilidade temporária com os consumidores da estrutura anterior.
 * Remover após a migração para a resolução de canais da CF-092.
 */
export const contactInfo = {
  whatsapp: getAvailableContactValue(contactConfig.channels.whatsapp),

  email: getAvailableContactValue(contactConfig.channels.email),

  location: contactConfig.location,
} as const;

export const contactLinks = {
  whatsapp: contactInfo.whatsapp ? `https://wa.me/${contactInfo.whatsapp}` : null,

  email: contactInfo.email ? `mailto:${contactInfo.email}` : null,
} as const;

export const hasDirectContact = Boolean(contactLinks.whatsapp || contactLinks.email);

export const returnContactConfig = {
  subject: "Solicitação de reacolhimento responsável",

  message:
    "Olá, equipe Foster! Gostaria de conversar sobre o reacolhimento responsável de um animal que recebi de vocês. Poderiam me orientar sobre os próximos passos?",

  invitation: "Não espere que a situação se torne insustentável. Converse conosco.",

  preparingMessage:
    "O Foster ainda está em fase de implantação. Quando iniciarmos nossas atividades, você encontrará aqui os canais para solicitar o reacolhimento responsável.",

  preparingLabel: "Atendimento em preparação",

  unavailableMessage:
    "Nosso compromisso de receber seu animal de volta permanece. Estamos com uma indisponibilidade temporária nos canais de atendimento. Por favor, tente novamente em breve e mantenha o animal em segurança até conseguir contato conosco.",

  unavailableLabel: "Atendimento temporariamente indisponível",

  instagramGuidance:
    "Ao entrar em contato pelo Instagram, envie uma mensagem privada informando que precisa de orientação sobre o reacolhimento de um animal do Foster.",

  supportMessage:
    "Mesmo que você ainda esteja avaliando essa decisão, nossa equipe poderá conversar com você e ajudar a compreender as alternativas disponíveis.",
} as const;
