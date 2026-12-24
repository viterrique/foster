import { contactLinks, hasReturnContact, returnContactConfig } from "@/data/contact";

export function getReturnWhatsAppUrl(): string | null {
  if (!hasReturnContact || !contactLinks.whatsapp) {
    return null;
  }

  const url = new URL(contactLinks.whatsapp);

  url.searchParams.set("text", returnContactConfig.message);

  return url.toString();
}

export function getReturnEmailUrl(): string | null {
  if (!hasReturnContact || !contactLinks.email) {
    return null;
  }

  const subject = encodeURIComponent(returnContactConfig.subject);
  const body = encodeURIComponent(returnContactConfig.message);

  return `${contactLinks.email}?subject=${subject}&body=${body}`;
}
