import { returnContactConfig } from "@/data/contact";
import { contactPurposes } from "@/data/contact-purposes";
import { getContactChannels } from "@/lib/contact";
import { getContactLinks } from "@/lib/contact-links";
import { getContactMessage } from "@/lib/contact-messages";

import type { ContactChannels, ContactPurposes } from "@/types/contact";

export function getReturnContactData(
  purposes: ContactPurposes = contactPurposes,
  institutionalChannels?: ContactChannels,
) {
  if (purposes.return.status === "preparing") {
    return {
      state: "preparing",
      message: returnContactConfig.preparingMessage,
      label: returnContactConfig.preparingLabel,
    } as const;
  }

  const channels = getContactChannels("return", purposes, institutionalChannels);

  const contactMessage = getContactMessage("return");

  const links = getContactLinks(channels, contactMessage);

  const hasLinks = Boolean(links.whatsapp || links.email || links.instagram);

  if (!hasLinks) {
    return {
      state: "unavailable",
      message: returnContactConfig.unavailableMessage,
      label: returnContactConfig.unavailableLabel,
    } as const;
  }

  return {
    state: "available",
    links,
    instagramGuidance: contactMessage.instagramGuidance,
  } as const;
}

export const returnContactData = getReturnContactData();

export const hasReturnContact = returnContactData.state === "available";
