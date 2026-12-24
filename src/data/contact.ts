export type ContactInfo = {
  whatsapp: string | null;
  email: string | null;
  location: string | null;
};

export type SocialNetwork = {
  name: string;
  href: string;
};

export const contactInfo: ContactInfo = {
  whatsapp: null,
  email: null,
  location: null,
};

export const socialNetworks: readonly SocialNetwork[] = [];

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
