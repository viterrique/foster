"use client";

import { useState } from "react";
import Image from "next/image";
import { PawPrint } from "lucide-react";

import { cn } from "@/lib/cn";
import type { AnimalImage } from "@/types/animal";

export type AnimalGalleryProps = {
  images: readonly AnimalImage[];
  animalName: string;
  className?: string;
};

export function AnimalGallery({ images, animalName, className }: AnimalGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const activeIndex = images[selectedIndex] ? selectedIndex : 0;
  const selectedImage = images[activeIndex];

  const hasMultipleImages = images.length > 1;

  if (!selectedImage) {
    return (
      <div
        className={cn(
          "flex aspect-[4/3] flex-col items-center justify-center gap-4",
          "rounded-card bg-sage text-sage-dark",
          className,
        )}
      >
        <PawPrint size={56} strokeWidth={1.5} aria-hidden="true" />

        <p className="text-body font-medium">Foto em breve</p>
      </div>
    );
  }

  return (
    <section aria-label={`Galeria de fotos de ${animalName}`} className={cn("min-w-0", className)}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-sage">
        <Image
          src={selectedImage.src}
          alt={selectedImage.alt}
          fill
          sizes="(min-width: 1280px) 584px, (min-width: 1024px) 46vw, 92vw"
          className="object-cover"
        />

        {hasMultipleImages && (
          <span
            aria-hidden="true"
            className={cn(
              "absolute right-4 bottom-4",
              "rounded-full bg-forest/90 px-3 py-1",
              "text-small font-medium text-ivory",
            )}
          >
            {activeIndex + 1} / {images.length}
          </span>
        )}
      </div>

      {hasMultipleImages && (
        <>
          <p className="sr-only" aria-live="polite" aria-atomic="true">
            Foto {activeIndex + 1} de {images.length}. {selectedImage.alt}
          </p>

          <ul className="mt-4 flex flex-wrap gap-3">
            {images.map((image, index) => {
              const isSelected = index === activeIndex;

              return (
                <li key={image.src}>
                  <button
                    type="button"
                    aria-label={`Exibir foto ${index + 1} de ${animalName}`}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedIndex(index)}
                    className={cn(
                      "relative block aspect-[4/3] w-20",
                      "overflow-hidden rounded-button bg-sage",
                      "transition-opacity duration-200 ease-foster",
                      "sm:w-24",
                      isSelected
                        ? "ring-2 ring-forest ring-offset-2"
                        : "opacity-70 hover:opacity-100 focus-visible:opacity-100",
                    )}
                  >
                    <Image
                      src={image.src}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 96px, 80px"
                      className="object-cover"
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </section>
  );
}
