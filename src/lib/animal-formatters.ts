import type { Animal, AnimalSex, AnimalSize, AnimalSpecies } from "@/types/animal";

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

const sizeLabels = {
  small: "Pequeno",
  medium: "Médio",
  large: "Grande",
  giant: "Gigante",
} as const satisfies Record<AnimalSize, string>;

export function getAnimalSizeLabel(size: AnimalSize): string {
  return sizeLabels[size];
}

const birthDateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const estimatedBirthDateFormatter = new Intl.DateTimeFormat("pt-BR", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatAnimalBirthDate(birthDate?: string, estimated = false): string | undefined {
  if (!birthDate) {
    return undefined;
  }

  const date = new Date(birthDate);

  if (Number.isNaN(date.getTime())) {
    return undefined;
  }

  const formatter = estimated ? estimatedBirthDateFormatter : birthDateFormatter;

  return formatter.format(date);
}
