import { contactGreeting, contactMessages } from "@/data/contact-messages";

import type { Animal } from "@/types/animal";
import type { ContactMessage, ContactPurpose } from "@/types/contact";

export function getContactMessage(purpose: ContactPurpose): ContactMessage {
  return contactMessages[purpose];
}

export function getAnimalInstagramGuidance(animal: Animal) {
  return {
    introduction: "Ao conversar pelo Instagram, informe o nome ",
    name: animal.name,
    separator: " e o código ",
    id: animal.id,
    ending: ".",
  } as const;
}

export function getAnimalContactMessage(animal: Animal): ContactMessage {
  const process = animal.purpose === "sale" ? "aquisição responsável" : "adoção responsável";

  const guidance = getAnimalInstagramGuidance(animal);

  return {
    subject: `Interesse em ${process} — ${animal.name} (${animal.id})`,

    message: [
      contactGreeting,
      `Tenho interesse em conhecer melhor ${animal.name} e gostaria de saber mais sobre o processo de ${process}.`,
      `Identificação do animal: ${animal.id}`,
      "Poderiam me orientar sobre os próximos passos?",
    ].join("\n\n"),

    instagramGuidance: [
      guidance.introduction,
      guidance.name,
      guidance.separator,
      guidance.id,
      guidance.ending,
    ].join(""),
  };
}
