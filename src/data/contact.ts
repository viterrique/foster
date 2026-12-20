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
