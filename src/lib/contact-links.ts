import type { ContactLinks, ResolvedContactChannels } from "@/types/contact";

type ContactLinkOptions = {
  message?: string;
  subject?: string;
};

function getWhatsAppLink(whatsapp: string | null, message?: string): string | null {
  if (!whatsapp) {
    return null;
  }

  const url = new URL(`https://wa.me/${whatsapp}`);

  if (message) {
    url.searchParams.set("text", message);
  }

  return url.toString();
}

function getEmailLink(email: string | null, options: ContactLinkOptions): string | null {
  if (!email) {
    return null;
  }

  const params: string[] = [];

  if (options.subject) {
    params.push(`subject=${encodeURIComponent(options.subject)}`);
  }

  if (options.message) {
    const body = options.message.replace(/\r?\n/g, "\r\n");

    params.push(`body=${encodeURIComponent(body)}`);
  }

  const query = params.length > 0 ? `?${params.join("&")}` : "";

  return `mailto:${email}${query}`;
}

function getInstagramLink(instagram: string | null): string | null {
  if (!instagram) {
    return null;
  }

  return `https://www.instagram.com/${instagram}/`;
}

export function getContactLinks(
  channels: ResolvedContactChannels,
  options: ContactLinkOptions = {},
): ContactLinks {
  return {
    whatsapp: getWhatsAppLink(channels.whatsapp, options.message),

    email: getEmailLink(channels.email, options),

    instagram: getInstagramLink(channels.instagram),
  };
}
