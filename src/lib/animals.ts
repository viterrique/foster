import type { Animal, AnimalPurpose, AnimalSpecies, AnimalStatus } from "@/types/animal";

export type AnimalFilters = {
  purpose?: AnimalPurpose;
  species?: AnimalSpecies;
  status?: AnimalStatus;
  featured?: boolean;
};

export function filterAnimals(animals: readonly Animal[], filters: AnimalFilters = {}): Animal[] {
  const { purpose, species, status, featured } = filters;

  return animals.filter((animal) => {
    if (purpose !== undefined && animal.purpose !== purpose) {
      return false;
    }

    if (species !== undefined && animal.species !== species) {
      return false;
    }

    if (status !== undefined && animal.status !== status) {
      return false;
    }

    if (featured !== undefined && animal.featured !== featured) {
      return false;
    }

    return true;
  });
}

export function isPublicAnimal(animal: Animal): boolean {
  return animal.status === "available" || animal.status === "reserved";
}

export function canExpressInterest(animal: Animal): boolean {
  return animal.status === "available";
}

export function getCatalogAnimals(
  animals: readonly Animal[],
  purpose: AnimalPurpose,
  species?: AnimalSpecies,
): Animal[] {
  return filterAnimals(animals, {
    purpose,
    species,
  }).filter(isPublicAnimal);
}

export function getFeaturedAnimals(
  animals: readonly Animal[],
  purpose: AnimalPurpose,
  limit = 3,
): Animal[] {
  if (!Number.isInteger(limit) || limit <= 0) {
    return [];
  }

  return filterAnimals(animals, {
    purpose,
    status: "available",
    featured: true,
  }).slice(0, limit);
}

export function getAnimalBySlug(animals: readonly Animal[], slug: string): Animal | undefined {
  return animals.find((animal) => animal.slug === slug);
}

export function getPublicAnimalBySlug(
  animals: readonly Animal[],
  slug: string,
  purpose: AnimalPurpose,
): Animal | undefined {
  const animal = getAnimalBySlug(animals, slug);

  if (!animal) {
    return undefined;
  }

  if (animal.purpose !== purpose) {
    return undefined;
  }

  if (!isPublicAnimal(animal)) {
    return undefined;
  }

  return animal;
}
