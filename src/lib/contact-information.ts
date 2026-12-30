import { contactConfig } from "@/data/contact";
import { contactInformationContent } from "@/data/contact-information";
import { contactPurposes } from "@/data/contact-purposes";
import { isContactPurposeAvailable } from "@/lib/contact";

import type { ContactInfo, ContactPurposes } from "@/types/contact";

export function getContactInformation(
  config: ContactInfo = contactConfig,
  purposes: ContactPurposes = contactPurposes,
) {
  const businessHours = config.businessHours?.filter(
    ({ days, hours }) => days.trim() && hours.trim(),
  );

  const location = config.location?.trim() || null;

  const serviceArea = config.serviceArea?.trim() || null;

  const visitConfig = purposes.visit;

  const hasVisitChannels = isContactPurposeAvailable("visit", purposes, config.channels);

  const visitStatus =
    visitConfig.status === "available" && !hasVisitChannels ? "unavailable" : visitConfig.status;

  return {
    businessHours: businessHours?.length ? businessHours : null,

    location,

    serviceArea,

    visits: {
      status: visitStatus,

      message:
        visitStatus === "unavailable" && visitConfig.status === "unavailable"
          ? visitConfig.reason
          : contactInformationContent.visits[visitStatus],
    },
  };
}

export const contactInformation = getContactInformation();
