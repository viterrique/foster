import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { AnimalGrid } from "@/components/animals/animal-grid";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { animals } from "@/data/animals";
import { featuredAnimalsContent } from "@/data/featured-animals";
import { getFeaturedAnimals } from "@/lib/animals";
import { cn } from "@/lib/cn";
import type { AnimalPurpose } from "@/types/animal";

export type FeaturedAnimalsProps = {
  purpose: AnimalPurpose;
};

export function FeaturedAnimals({ purpose }: FeaturedAnimalsProps) {
  const featuredAnimals = getFeaturedAnimals(animals, purpose);

  if (featuredAnimals.length === 0) {
    return null;
  }

  const { headingId, eyebrow, title, description, action } = featuredAnimalsContent[purpose];

  const hasOddCount = featuredAnimals.length % 2 !== 0;

  return (
    <section
      aria-labelledby={headingId}
      className={cn("py-section", purpose === "adoption" && "bg-sage")}
    >
      <Container>
        <SectionHeading
          headingId={headingId}
          eyebrow={eyebrow}
          title={title}
          description={description}
          align="center"
        />

        <AnimalGrid
          animals={featuredAnimals}
          mobileLayout="horizontal"
          className={cn(
            "mt-6 md:mt-12",
            hasOddCount && [
              "md:max-lg:grid-cols-4",
              "md:max-lg:[&>li]:col-span-2",
              "md:max-lg:[&>li:last-child]:col-start-2",
            ],
          )}
        />

        <div className="mt-4 flex justify-center md:mt-10">
          <Link
            href={action.href}
            className={cn(
              buttonVariants({
                variant: "secondary",
                size: "md",
              }),
              "w-full sm:w-auto",
            )}
          >
            {action.label}

            <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
