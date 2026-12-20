import type { Animal, AnimalSex, AnimalSpecies } from "@/types/animal";

const speciesLabels = {
  dog: "Cão",
  cat: "Gato",
  rabbit: "Coelho",
  bird: "Ave",
  other: "Outra espécie",
} as const satisfies Record<AnimalSpecies, string>;

const sexLabels = {
  male: "Macho",
  female: "Fêmea",
  unknown: "Sexo desconhecido",
} as const satisfies Record<AnimalSex, string>;

export function getAnimalTypeLabel(animal: Animal): string {
  return animal.breed ?? animal.speciesName ?? speciesLabels[animal.species];
}

export function getAnimalSexLabel(sex: AnimalSex): string {
  return sexLabels[sex];
}

const personalityFormatter = new Intl.ListFormat("pt-BR", {
  style: "long",
  type: "conjunction",
});

export function formatAnimalPersonality(personality?: readonly string[]): string | undefined {
  if (!personality?.length) {
    return undefined;
  }

  const traits = personality
    .slice(0, 3)
    .map((trait, index) => (index === 0 ? trait : trait.toLocaleLowerCase("pt-BR")));

  return `${personalityFormatter.format(traits)}.`;
}
