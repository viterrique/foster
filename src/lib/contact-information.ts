import { contactConfig } from "@/data/contact";
import { contactInformationContent } from "@/data/contact-information";
import { contactPurposes } from "@/data/contact-purposes";
import { formatBusinessHoursSchedule, getBusinessHours } from "@/lib/business-hours";
import { isContactPurposeAvailable } from "@/lib/contact";
import { formatContactLocation } from "@/lib/contact-location";
import { formatServiceArea } from "@/lib/service-area";

import type { ContactInfo, ContactPurposes, FormattedBusinessHoursSchedule } from "@/types/contact";

type BusinessHoursInformation =
  | {
      status: "available";
      schedule: FormattedBusinessHoursSchedule;
      maxPeriodsPerEntry: number;
      message: null;
    }
  | {
      status: "preparing" | "missing" | "unavailable" | "closed";
      schedule: null;
      message: string;
    };

function getBusinessHoursInformation(
  config: ContactInfo,
  purposes: ContactPurposes,
): BusinessHoursInformation {
  const content = contactInformationContent.businessHours;

  const general = purposes.general;

  if (general.status !== "available") {
    return {
      status: general.status,
      schedule: null,

      message:
        general.status === "unavailable"
          ? general.reason.trim() || content.unavailable
          : content[general.status],
    };
  }

  const schedule = getBusinessHours(
    {
      purpose: "general",
      institutional: config.businessHours,
      specialized: config.specializedBusinessHours,
    },
    purposes,
  );

  const formattedSchedule = schedule ? formatBusinessHoursSchedule(schedule) : null;

  if (!schedule || !formattedSchedule) {
    return {
      status: "missing",
      schedule: null,
      message: content.missing,
    };
  }

  const maxPeriodsPerEntry = schedule.entries.reduce(
    (maximum, entry) =>
      entry.status === "regular" ? Math.max(maximum, entry.periods.length) : maximum,
    0,
  );

  return {
    status: "available",
    schedule: formattedSchedule,
    maxPeriodsPerEntry,
    message: null,
  };
}

export function getContactInformation(
  config: ContactInfo = contactConfig,
  purposes: ContactPurposes = contactPurposes,
) {
  const businessHours = getBusinessHoursInformation(config, purposes);

  const location = formatContactLocation(config.location);

  const serviceArea = formatServiceArea(config.serviceArea);

  const visitConfig = purposes.visit;

  const hasVisitChannels = isContactPurposeAvailable("visit", purposes, config.channels);

  const visitStatus =
    visitConfig.status === "available" && !hasVisitChannels ? "unavailable" : visitConfig.status;

  const hasGeneralChannels = isContactPurposeAvailable("general", purposes, config.channels);

  return {
    businessHours,

    location,

    serviceArea,

    visits: {
      status: visitStatus,

      message:
        visitStatus === "unavailable" && visitConfig.status === "unavailable"
          ? visitConfig.reason
          : contactInformationContent.visits[visitStatus],
    },

    hasGeneralChannels,
  };
}

export const contactInformation = getContactInformation();
