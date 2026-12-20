import { AnimalCard } from "@/components/animals/animal-card";
import { cn } from "@/lib/cn";
import type { Animal } from "@/types/animal";

export type AnimalGridProps = {
  animals: readonly Animal[];
  className?: string;
};

export function AnimalGrid({ animals, className }: AnimalGridProps) {
  return (
    <ul className={cn("grid grid-cols-1 gap-card-gap", "md:grid-cols-2 lg:grid-cols-3", className)}>
      {animals.map((animal) => (
        <li key={animal.id} className="min-w-0">
          <AnimalCard animal={animal} />
        </li>
      ))}
    </ul>
  );
}
