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
