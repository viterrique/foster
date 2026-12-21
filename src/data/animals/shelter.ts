import type { AdoptionAnimal } from "@/types/animal";

export const shelterAnimals = [
  {
    id: "animal-007",
    slug: "mel",
    name: "Mel",

    purpose: "adoption",
    status: "available",

    species: "dog",
    sex: "female",
    size: "medium",

    birthDate: "2022-06-01",
    estimatedBirthDate: true,

    description:
      "Mel é uma cachorrinha alegre e carinhosa. Adora receber atenção, passear e compartilhar momentos ao lado das pessoas.",

    personality: ["Carinhosa", "Alegre", "Sociável"],

    rescueStory:
      "Foi acolhida após ser encontrada nas ruas e passou por um período de recuperação e socialização.",

    adoptionRequirements: ["Ambiente seguro", "Disponibilidade para passeios diários"],

    images: [
      {
        src: "/images/animals/animal-007/cover.webp",
        alt: "Mel, cachorrinha caramelo de peito branco, sentada no gramado com a cabeça inclinada e expressão alegre.",
      },
    ],

    featured: true,
  },
  {
    id: "animal-008",
    slug: "simba",
    name: "Simba",

    purpose: "adoption",
    status: "available",

    species: "cat",
    sex: "male",
    size: "small",

    birthDate: "2024-09-01",
    estimatedBirthDate: true,

    description:
      "Simba é um gato curioso e independente que gosta de explorar novos ambientes e descansar próximo de pessoas em quem confia.",

    personality: ["Curioso", "Independente", "Tranquilo"],

    rescueStory: "Foi resgatado ainda jovem e encontrou no Foster um ambiente seguro para crescer.",

    adoptionRequirements: ["Residência com janelas protegidas", "Ambiente enriquecido para gatos"],

    images: [
      {
        src: "/images/animals/animal-008/cover.webp",
        alt: "Simba, gato rajado de olhos esverdeados e patas brancas, sentado no gramado com olhar atento.",
      },
    ],

    featured: true,
  },
  {
    id: "animal-009",
    slug: "tobias",
    name: "Tobias",

    purpose: "adoption",
    status: "available",

    species: "rabbit",
    sex: "male",
    size: "small",

    birthDate: "2025-01-15",
    estimatedBirthDate: true,

    description:
      "Tobias é um coelho tranquilo e curioso, que gosta de explorar o ambiente e se aproximar das pessoas no seu próprio ritmo.",

    personality: ["Dócil", "Curioso", "Tranquilo"],

    adoptionRequirements: ["Espaço adequado para a espécie", "Ambiente protegido"],

    images: [
      {
        src: "/images/animals/animal-009/cover.webp",
        alt: "Tobias, coelho branco com manchas marrons, sentado no gramado com as orelhas erguidas e olhar curioso.",
      },
    ],

    featured: true,
  },
  {
    id: "animal-010",
    slug: "max",
    name: "Max",

    purpose: "adoption",
    status: "available",

    species: "dog",
    breed: "Pastor-alemão",
    sex: "male",
    size: "large",

    birthDate: "2020-04-01",

    description:
      "Max é um pastor-alemão adulto que aprecia ambientes tranquilos, passeios e a companhia de pessoas com quem possui vínculo.",

    personality: ["Companheiro", "Leal", "Tranquilo"],

    training: "Obediência básica",

    rescueStory:
      "Max retornou ao Foster após uma mudança nas condições de vida de sua família e está pronto para encontrar um novo lar.",

    specialNeeds: ["Acompanhamento veterinário periódico"],

    adoptionRequirements: [
      "Disponibilidade para adaptação gradual",
      "Espaço adequado para um cão de grande porte",
    ],

    images: [
      {
        src: "/images/animals/animal-010/cover.webp",
        alt: "Max, pastor-alemão adulto de pelagem preta e caramelo, descansando sobre o gramado.",
      },
    ],

    featured: false,
  },
  {
    id: "animal-011",
    slug: "amora",
    name: "Amora",

    purpose: "adoption",
    status: "reserved",

    species: "cat",
    sex: "female",
    size: "small",

    birthDate: "2024-03-01",
    estimatedBirthDate: true,

    description:
      "Amora é uma gata afetuosa que gosta de ambientes tranquilos e de receber carinho.",

    personality: ["Afetuosa", "Tranquila"],

    images: [
      {
        src: "/images/animals/animal-011/cover.webp",
        alt: "Amora, gata de pelagem preta e olhos amarelo-esverdeados, sentada sobre o gramado.",
      },
    ],

    featured: false,
  },
  {
    id: "animal-012",
    slug: "pipoca",
    name: "Pipoca",

    purpose: "adoption",
    status: "assessment",

    species: "bird",
    speciesName: "Calopsita",
    sex: "unknown",

    description:
      "Pipoca é uma calopsita recém-acolhida que está passando pelo processo inicial de avaliação e adaptação.",

    images: [],

    featured: false,
  },
  {
    id: "animal-013",
    slug: "bento",
    name: "Bento",

    purpose: "adoption",
    status: "recovering",

    species: "dog",
    sex: "male",
    size: "medium",

    birthDate: "2021-08-01",
    estimatedBirthDate: true,

    description:
      "Bento é um cachorro gentil que está recebendo os cuidados necessários para sua recuperação.",

    personality: ["Gentil", "Calmo"],

    specialNeeds: ["Acompanhamento veterinário", "Cuidados individualizados"],

    images: [],

    featured: false,
  },
  {
    id: "animal-014",
    slug: "chico",
    name: "Chico",

    purpose: "adoption",
    status: "unavailable",

    species: "other",
    speciesName: "Porquinho-da-índia",
    sex: "male",
    size: "small",

    description:
      "Chico é um porquinho-da-índia que recebe acompanhamento e cuidados permanentes no Foster.",

    specialNeeds: ["Cuidados permanentes"],

    images: [],

    featured: false,
  },
  {
    id: "animal-015",
    slug: "luna",
    name: "Luna",

    purpose: "adoption",
    status: "adopted",

    species: "cat",
    sex: "female",
    size: "small",

    birthDate: "2023-02-01",
    estimatedBirthDate: true,

    description:
      "Luna é uma gata brincalhona e companheira que encontrou uma nova família por meio da adoção responsável.",

    personality: ["Brincalhona", "Carinhosa"],

    images: [],

    featured: false,
  },
] as const satisfies readonly AdoptionAnimal[];
