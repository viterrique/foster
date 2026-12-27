import type { ContactChannelConfig, ContactInfo, SocialNetwork } from "@/types/contact";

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

function getAvailableContactValue(channel: ContactChannelConfig): string | null {
  if (channel.status !== "available") {
    return null;
  }

  return channel.value.trim() || null;
}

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
  enabled: false,

  subject: "Solicitação de reacolhimento responsável",

  message:
    "Olá, equipe Foster! Gostaria de conversar sobre o reacolhimento responsável de um animal que recebi de vocês. Poderiam me orientar sobre os próximos passos?",

  invitation: "Não espere que a situação se torne insustentável. Converse conosco.",

  unavailableMessage:
    "O Foster ainda está em fase de implantação. Quando iniciarmos nossas atividades, você encontrará aqui os canais para solicitar o reacolhimento responsável.",

  unavailableLabel: "Atendimento em preparação",
} as const;

export const hasReturnContact = returnContactConfig.enabled && hasDirectContact;
