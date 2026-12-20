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

  images: readonly AnimalImage[];

  featured: boolean;
};

export type Animal = AnimalBase & {
  status: AnimalStatus;
};
