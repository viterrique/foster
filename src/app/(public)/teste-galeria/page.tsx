import { AnimalGallery } from "@/components/animals/animal-gallery";
import { Container } from "@/components/ui/container";
import { animals } from "@/data/animals";
import { getAnimalBySlug } from "@/lib/animals";

export default function GalleryTestPage() {
  const testAnimals = [
    getAnimalBySlug(animals, "thor"),
    getAnimalBySlug(animals, "athena"),
    getAnimalBySlug(animals, "freya"),
    getAnimalBySlug(animals, "simba"),
  ];

  return (
    <main className="py-section">
      <Container>
        <h1>Teste da galeria de animais</h1>

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          {testAnimals.map((animal) =>
            animal ? (
              <div key={animal.id}>
                <h2 className="mb-6">{animal.name}</h2>

                <AnimalGallery images={animal.images} animalName={animal.name} />
              </div>
            ) : null,
          )}
        </div>
      </Container>
    </main>
  );
}
