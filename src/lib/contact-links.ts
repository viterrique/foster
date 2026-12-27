import type { ContactLinks, ResolvedContactChannels } from "@/types/contact";

export function getContactLinks(channels: ResolvedContactChannels): ContactLinks {
  return {
    whatsapp: channels.whatsapp ? `https://wa.me/${channels.whatsapp}` : null,

    email: channels.email ? `mailto:${channels.email}` : null,

    instagram: channels.instagram ? `https://www.instagram.com/${channels.instagram}/` : null,
  };
}
