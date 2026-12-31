import { contactConfig, returnContactConfig } from "@/data/contact";
import { contactPurposes } from "@/data/contact-purposes";
import { formatBusinessHoursSchedule, getBusinessHours } from "@/lib/business-hours";
import { getContactChannels } from "@/lib/contact";
import { getContactLinks } from "@/lib/contact-links";
import { getContactMessage } from "@/lib/contact-messages";

import type {
  ContactChannels,
  ContactInfo,
  ContactPurposes,
  FormattedBusinessHoursSchedule,
} from "@/types/contact";

type ReturnBusinessHoursConfig = Pick<ContactInfo, "businessHours" | "specializedBusinessHours">;

function getReturnBusinessHours(
  config: ReturnBusinessHoursConfig,
  purposes: ContactPurposes,
): FormattedBusinessHoursSchedule | null {
  const schedule = getBusinessHours(
    {
      purpose: "return",
      institutional: config.businessHours,
      specialized: config.specializedBusinessHours,
    },
    purposes,
  );

  return schedule ? formatBusinessHoursSchedule(schedule) : null;
}

export function getReturnContactData(
  purposes: ContactPurposes = contactPurposes,
  institutionalChannels?: ContactChannels,
  hoursConfig: ReturnBusinessHoursConfig = contactConfig,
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

  const businessHours = getReturnBusinessHours(hoursConfig, purposes);

  return {
    state: "available",
    links,
    instagramGuidance: contactMessage.instagramGuidance,
    businessHours,
  } as const;
}

export const returnContactData = getReturnContactData();

export const hasReturnContact = returnContactData.state === "available";
