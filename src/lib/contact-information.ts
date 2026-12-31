import { contactConfig } from "@/data/contact";
import { contactInformationContent } from "@/data/contact-information";
import { contactPurposes } from "@/data/contact-purposes";
import { formatBusinessHoursSchedule, getBusinessHours } from "@/lib/business-hours";
import { isContactPurposeAvailable } from "@/lib/contact";

import type { ContactInfo, ContactPurposes } from "@/types/contact";

export function getContactInformation(
  config: ContactInfo = contactConfig,
  purposes: ContactPurposes = contactPurposes,
) {
  const schedule = getBusinessHours(
    {
      purpose: "general",
      institutional: config.businessHours,
      specialized: config.specializedBusinessHours,
    },
    purposes,
  );

  const businessHours = schedule ? formatBusinessHoursSchedule(schedule) : null;

  const location = config.location?.trim() || null;

  const serviceArea = config.serviceArea?.trim() || null;

  const visitConfig = purposes.visit;

  const hasVisitChannels = isContactPurposeAvailable("visit", purposes, config.channels);

  const visitStatus =
    visitConfig.status === "available" && !hasVisitChannels ? "unavailable" : visitConfig.status;

  return {
    businessHours: businessHours?.entries ?? null,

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
