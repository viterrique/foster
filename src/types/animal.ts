import type { BusinessHoursSchedule } from "@/types/contact";

export type AnimalSpecies = "dog" | "cat" | "rabbit" | "bird" | "other";

export type AnimalSex = "male" | "female" | "unknown";

export type AnimalSize = "small" | "medium" | "large" | "giant";

export type AnimalStatus =
  "assessment" | "recovering" | "available" | "reserved" | "sold" | "adopted" | "unavailable";

export type SharedAnimalStatus = Exclude<AnimalStatus, "sold" | "adopted">;

export type SaleAnimalStatus = SharedAnimalStatus | "sold";

export type AdoptionAnimalStatus = SharedAnimalStatus | "adopted";

export type AnimalImage = {
  src: string;
  alt: string;
};

export type AnimalBase = {
  id: string;
  slug: string;
  name: string;

  species: AnimalSpecies;
  speciesName?: string;
  breed?: string;
  sex: AnimalSex;
  size?: AnimalSize;

  birthDate?: string;
  estimatedBirthDate?: boolean;

  description: string;
  personality?: readonly string[];
  specialNeeds?: readonly string[];
  training?: string;

  images: readonly AnimalImage[];

  featured: boolean;

  interestBusinessHours?: BusinessHoursSchedule;
};

export type SaleAnimal = AnimalBase & {
  purpose: "sale";
  status: SaleAnimalStatus;

  species: "dog";
  breed: "Pastor-alemão";

  lineage?: string;
};

export type AdoptionAnimal = AnimalBase & {
  purpose: "adoption";
  status: AdoptionAnimalStatus;

  rescueStory?: string;
  adoptionRequirements?: readonly string[];
};

export type Animal = SaleAnimal | AdoptionAnimal;

export type AnimalPurpose = Animal["purpose"];
