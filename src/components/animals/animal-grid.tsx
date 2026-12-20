import type { ReactNode } from "react";

import { AnimalCard } from "@/components/animals/animal-card";
import { cn } from "@/lib/cn";
import type { Animal } from "@/types/animal";

export type AnimalGridProps = {
  animals: readonly Animal[];
  mobileLayout?: "grid" | "horizontal";
  emptyState?: ReactNode;
  className?: string;
};

export function AnimalGrid({
  animals,
  mobileLayout = "grid",
  emptyState,
  className,
}: AnimalGridProps) {
  if (animals.length === 0) {
    return emptyState ? <div className={className}>{emptyState}</div> : null;
  }

  const isHorizontal = mobileLayout === "horizontal" && animals.length > 1;

  return (
    <ul
      className={cn(
        "grid gap-card-gap",
        "md:grid-cols-2 lg:grid-cols-3",
        isHorizontal
          ? [
              "max-md:grid-flow-col",
              "max-md:auto-cols-[min(88%,22rem)]",
              "max-md:overflow-x-auto",
              "max-md:snap-x max-md:snap-mandatory",
              "max-md:scroll-px-gutter",
              "max-md:-mx-gutter max-md:px-gutter",
              "max-md:py-6",
              "max-md:[&:has(:focus-visible)>li:not(:focus-within)]:snap-align-none",
            ]
          : "grid-cols-1",
        className,
      )}
    >
      {animals.map((animal) => (
        <li key={animal.id} className={cn("min-w-0", isHorizontal && "max-md:snap-start")}>
          <AnimalCard animal={animal} />
        </li>
      ))}
    </ul>
  );
}
