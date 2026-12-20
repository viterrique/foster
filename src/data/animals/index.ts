import type { Animal } from "@/types/animal";

import { shepherds } from "./shepherds";
import { shelterAnimals } from "./shelter";

export { shepherds, shelterAnimals };

export const animals: readonly Animal[] = [...shepherds, ...shelterAnimals];
