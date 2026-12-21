import { canExpressInterest } from "@/lib/animals";
import type { Animal } from "@/types/animal";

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

export function getAnimalInterestUrl(animal: Animal, whatsappUrl: string | null): string | null {
  if (!canExpressInterest(animal) || !whatsappUrl) {
    return null;
  }

  const url = new URL(whatsappUrl);

  url.searchParams.set("text", getAnimalInterestMessage(animal));

  return url.toString();
}
