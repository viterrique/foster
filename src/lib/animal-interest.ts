import { contactConfig } from "@/data/contact";
import { contactPurposes } from "@/data/contact-purposes";
import { canExpressInterest } from "@/lib/animals";
import { formatBusinessHoursSchedule, getBusinessHours } from "@/lib/business-hours";
import { getContactChannels } from "@/lib/contact";
import { getContactLinks } from "@/lib/contact-links";
import { getAnimalContactMessage } from "@/lib/contact-messages";

import type { Animal } from "@/types/animal";
import type {
  ContactInfo,
  ContactLinks,
  ContactPurpose,
  ContactPurposes,
  FormattedBusinessHoursSchedule,
} from "@/types/contact";

type AnimalInterestPurpose = Extract<ContactPurpose, "acquisition" | "adoption">;

export function getAnimalInterestPurpose(animal: Animal): AnimalInterestPurpose {
  return animal.purpose === "sale" ? "acquisition" : "adoption";
}

export function getAnimalInterestLinks(animal: Animal): ContactLinks | null {
  if (!canExpressInterest(animal)) {
    return null;
  }

  const purpose = getAnimalInterestPurpose(animal);

  const channels = getContactChannels(purpose);

  const contactMessage = getAnimalContactMessage(animal);

  return getContactLinks(channels, contactMessage);
}

export function getAnimalInterestBusinessHours(
  animal: Animal,
  config: ContactInfo = contactConfig,
  purposes: ContactPurposes = contactPurposes,
): FormattedBusinessHoursSchedule | null {
  if (!canExpressInterest(animal)) {
    return null;
  }

  const purpose = getAnimalInterestPurpose(animal);

  const schedule = getBusinessHours(
    {
      purpose,
      institutional: config.businessHours,
      specialized: config.specializedBusinessHours,
      individual: animal.interestBusinessHours,
    },
    purposes,
  );

  return schedule ? formatBusinessHoursSchedule(schedule) : null;
}
