import type { AnimalSpecies } from "@/types/animal";

type ShelterSpeciesFilter = {
  value: AnimalSpecies;
  label: string;
};

export const shelterSpeciesFilters = [
  {
    value: "dog",
    label: "Cães",
  },
  {
    value: "cat",
    label: "Gatos",
  },
  {
    value: "rabbit",
    label: "Coelhos",
  },
  {
    value: "bird",
    label: "Aves",
  },
  {
    value: "other",
    label: "Outros",
  },
] as const satisfies readonly ShelterSpeciesFilter[];
