import { canExpressInterest } from "@/lib/animals";
import { getContactChannels } from "@/lib/contact";
import { getContactLinks } from "@/lib/contact-links";

import type { Animal } from "@/types/animal";
import type { ContactLinks, ContactPurpose } from "@/types/contact";

type AnimalInterestPurpose = Extract<ContactPurpose, "acquisition" | "adoption">;

export function getAnimalInterestPurpose(animal: Animal): AnimalInterestPurpose {
  return animal.purpose === "sale" ? "acquisition" : "adoption";
}

export function getAnimalInterestMessage(animal: Animal): string {
  const process = animal.purpose === "sale" ? "aquisição responsável" : "adoção responsável";

  return [
    "Olá, equipe do Canil Foster!",
    "",
    `Tenho interesse em conhecer melhor ${animal.name} e gostaria de saber mais sobre o processo de ${process}.`,
    "",
    `Identificação do animal: ${animal.id}`,
    "",
    "Poderiam me orientar sobre os próximos passos?",
  ].join("\n");
}

export function getAnimalInterestSubject(animal: Animal): string {
  const process = animal.purpose === "sale" ? "aquisição" : "adoção";

  return `Interesse em ${process} responsável — ${animal.name} (${animal.id})`;
}

export function getAnimalInterestLinks(animal: Animal): ContactLinks | null {
  if (!canExpressInterest(animal)) {
    return null;
  }

  const purpose = getAnimalInterestPurpose(animal);

  const channels = getContactChannels(purpose);

  return getContactLinks(channels, {
    message: getAnimalInterestMessage(animal),
    subject: getAnimalInterestSubject(animal),
  });
}
