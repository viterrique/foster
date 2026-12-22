"use client";

import { useState } from "react";
import { PawPrint } from "lucide-react";

import { AnimalGrid } from "@/components/animals/animal-grid";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { shelterSpeciesFilters } from "@/data/shelter-filters";
import { filterAnimals } from "@/lib/animals";
import type { Animal, AnimalSpecies } from "@/types/animal";

type ShelterCatalogResultsProps = {
  animals: readonly Animal[];
};

export function ShelterCatalogResults({ animals }: ShelterCatalogResultsProps) {
  const [selectedSpecies, setSelectedSpecies] = useState<AnimalSpecies | undefined>(undefined);

  const availableFilters = shelterSpeciesFilters.filter(({ value }) =>
    animals.some((animal) => animal.species === value),
  );

  const filteredAnimals = filterAnimals(animals, {
    species: selectedSpecies,
  });

  const resultCount = filteredAnimals.length;

  return (
    <div className="mt-10">
      {availableFilters.length > 1 && (
        <div
          role="group"
          data-back-to-top-avoid
          aria-label="Filtrar animais por espécie"
          className="mx-auto grid max-w-sm grid-cols-2 gap-3 sm:flex sm:max-w-none sm:flex-wrap sm:justify-center"
        >
          <Button
            variant={selectedSpecies === undefined ? "primary" : "secondary"}
            size="md"
            aria-pressed={selectedSpecies === undefined}
            onClick={() => setSelectedSpecies(undefined)}
          >
            Todos
          </Button>

          {availableFilters.map(({ value, label }) => (
            <Button
              key={value}
              variant={selectedSpecies === value ? "primary" : "secondary"}
              size="md"
              aria-pressed={selectedSpecies === value}
              onClick={() => setSelectedSpecies(value)}
            >
              {label}
            </Button>
          ))}
        </div>
      )}

      {animals.length > 0 && (
        <p role="status" aria-atomic="true" className="mt-6 text-center text-small text-muted">
          {resultCount === 1 ? "1 animal encontrado" : `${resultCount} animais encontrados`}
        </p>
      )}

      <AnimalGrid
        animals={filteredAnimals}
        centerLastRow
        className="mt-10"
        emptyState={
          <EmptyState
            icon={PawPrint}
            title="Nenhum animal disponível para adoção no momento."
            description="Estamos respeitando o tempo e as necessidades de cada animal. Volte em breve para conhecer os próximos amigos do Foster."
            className="bg-ivory"
          />
        }
      />
    </div>
  );
}
