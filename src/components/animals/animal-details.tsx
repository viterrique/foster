import { AnimalStatusBadge } from "@/components/animals/animal-status-badge";

import {
  formatAnimalBirthDate,
  getAnimalSexLabel,
  getAnimalSizeLabel,
  getAnimalTypeLabel,
} from "@/lib/animal-formatters";

import { cn } from "@/lib/cn";
import type { Animal } from "@/types/animal";

export type AnimalDetailsProps = {
  animal: Animal;
  className?: string;
};

type DetailFieldProps = {
  label: string;
  value?: string;
  className?: string;
};

function DetailField({ label, value, className }: DetailFieldProps) {
  if (!value?.trim()) {
    return null;
  }

  return (
    <div className={className}>
      <dt className="text-small font-medium text-stone-gray">{label}</dt>

      <dd className="mt-1 text-body font-semibold text-forest">{value}</dd>
    </div>
  );
}

type DetailSectionProps = {
  title: string;
  content?: string;
};

function DetailSection({ title, content }: DetailSectionProps) {
  if (!content?.trim()) {
    return null;
  }

  return (
    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-forest">{title}</h2>

      <p className="text-body leading-relaxed text-charcoal">{content}</p>
    </section>
  );
}

type DetailListProps = {
  title: string;
  items?: readonly string[];
};

function DetailList({ title, items }: DetailListProps) {
  const validItems = items?.filter((item) => item.trim());

  if (!validItems?.length) {
    return null;
  }

  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold text-forest">{title}</h2>

      <ul className={cn("list-disc space-y-2 pl-5", "text-body text-charcoal", "marker:text-moss")}>
        {validItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export function AnimalDetails({ animal, className }: AnimalDetailsProps) {
  const birthDate = formatAnimalBirthDate(animal.birthDate, animal.estimatedBirthDate);

  const personality = animal.personality?.filter((trait) => trait.trim());

  return (
    <div className={cn("min-w-0 space-y-8", className)}>
      {/* Identificação */}
      <header className="space-y-4">
        <AnimalStatusBadge status={animal.status} />

        <div className="space-y-2">
          <h1 className="text-heading">{animal.name}</h1>

          <p className="text-lg font-medium text-moss">
            {getAnimalTypeLabel(animal)}

            {animal.purpose === "adoption" && (
              <>
                <span aria-hidden="true"> · </span>
                <span>Adoção responsável</span>
              </>
            )}
          </p>
        </div>

        <p className="text-body leading-relaxed text-charcoal">{animal.description}</p>
      </header>

      {/* Características */}
      <dl className={cn("grid grid-cols-2 gap-x-6 gap-y-5", "border-y border-sage py-6")}>
        <DetailField label="Sexo" value={getAnimalSexLabel(animal.sex)} />

        <DetailField
          label="Porte"
          value={animal.size ? getAnimalSizeLabel(animal.size) : undefined}
        />

        <DetailField
          label={animal.estimatedBirthDate ? "Nascimento estimado" : "Nascimento"}
          value={birthDate}
          className="col-span-2"
        />
      </dl>

      {/* Personalidade */}
      {personality && personality.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-forest">Personalidade</h2>

          <ul className="flex flex-wrap gap-2">
            {personality.map((trait) => (
              <li
                key={trait}
                className={cn(
                  "rounded-full bg-sage px-4 py-2",
                  "text-small font-medium text-forest",
                )}
              >
                {trait}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Informações complementares */}
      <DetailSection title="Treinamento" content={animal.training} />

      {animal.purpose === "sale" && <DetailSection title="Linhagem" content={animal.lineage} />}

      {animal.purpose === "adoption" && (
        <DetailSection title="Minha história" content={animal.rescueStory} />
      )}

      <DetailList title="Necessidades especiais" items={animal.specialNeeds} />

      {animal.purpose === "adoption" && (
        <DetailList title="Requisitos para adoção" items={animal.adoptionRequirements} />
      )}
    </div>
  );
}
