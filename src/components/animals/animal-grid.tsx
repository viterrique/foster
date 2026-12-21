import type { ReactNode } from "react";

import { AnimalCard } from "@/components/animals/animal-card";
import { cn } from "@/lib/cn";
import type { Animal } from "@/types/animal";

export type AnimalGridProps = {
  animals: readonly Animal[];
  mobileLayout?: "grid" | "horizontal";
  centerLastRow?: boolean;
  emptyState?: ReactNode;
  className?: string;
};

export function AnimalGrid({
  animals,
  mobileLayout = "grid",
  centerLastRow = false,
  emptyState,
  className,
}: AnimalGridProps) {
  if (animals.length === 0) {
    return emptyState ? <div className={className}>{emptyState}</div> : null;
  }

  const isHorizontal = mobileLayout === "horizontal" && animals.length > 1;

  const hasOddCount = animals.length % 2 !== 0;
  const desktopRemainder = animals.length % 3;

  return (
    <ul
      className={cn(
        "grid gap-card-gap",

        centerLastRow ? "md:grid-cols-4 lg:grid-cols-6" : "md:grid-cols-2 lg:grid-cols-3",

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
      {animals.map((animal, index) => {
        const isLast = index === animals.length - 1;

        const isPenultimate = index === animals.length - 2;

        return (
          <li
            key={animal.id}
            className={cn(
              "min-w-0",

              isHorizontal && "max-md:snap-start",

              centerLastRow && [
                "md:col-span-2",

                hasOddCount && isLast && "md:max-lg:col-start-2",

                desktopRemainder === 1 && isLast && "lg:col-start-3",

                desktopRemainder === 2 && isPenultimate && "lg:col-start-2",
              ],
            )}
          >
            <AnimalCard animal={animal} />
          </li>
        );
      })}
    </ul>
  );
}
