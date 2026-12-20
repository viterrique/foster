import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PawPrint } from "lucide-react";

import { routeBuilders } from "@/config/routes";
import {
  formatAnimalPersonality,
  getAnimalSexLabel,
  getAnimalTypeLabel,
} from "@/lib/animal-formatters";
import { cn } from "@/lib/cn";
import type { Animal } from "@/types/animal";
import { AnimalStatusBadge } from "@/components/animals/animal-status-badge";

export type AnimalCardProps = {
  animal: Animal;
  className?: string;
};

export function AnimalCard({ animal, className }: AnimalCardProps) {
  const { name, slug, purpose, images, sex, personality, status } = animal;

  const cover = images[0];

  const href =
    purpose === "sale" ? routeBuilders.shepherd(slug) : routeBuilders.shelterAnimal(slug);

  const typeLabel = getAnimalTypeLabel(animal);
  const sexLabel = getAnimalSexLabel(sex);
  const personalityLabel = formatAnimalPersonality(personality);

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden",
        "rounded-card bg-surface shadow-card",
        "transition-shadow duration-200 ease-foster",
        "focus-within:shadow-card-hover hover:shadow-card-hover",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-sage">
        {cover ? (
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes="(min-width: 1280px) 384px, (min-width: 1024px) 31vw, (min-width: 768px) 46vw, 92vw"
            className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-foster motion-safe:group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-sage-dark">
            <PawPrint size={40} aria-hidden="true" />

            <span className="text-small font-medium">Foto em breve</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <AnimalStatusBadge status={status} className="mb-3" />

        <h3>{name}</h3>

        <p className="mt-1 text-small text-muted">
          {typeLabel} · {sexLabel}
        </p>

        {personalityLabel && <p className="mt-4 text-body text-muted">{personalityLabel}</p>}

        <div className="mt-auto pt-6">
          <Link
            href={href}
            className={cn(
              "inline-flex items-center gap-2",
              "font-semibold text-sage-dark",
              "after:absolute after:inset-0",
              "underline-offset-4 group-hover:underline",
            )}
          >
            Conhecer {name}
            <ArrowRight
              size={18}
              aria-hidden="true"
              className="motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
