import { canExpressInterest } from "@/lib/animals";
import { getContactChannels } from "@/lib/contact";
import { getContactLinks } from "@/lib/contact-links";
import { getAnimalContactMessage } from "@/lib/contact-messages";

import type { Animal } from "@/types/animal";
import type { ContactLinks, ContactPurpose } from "@/types/contact";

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
