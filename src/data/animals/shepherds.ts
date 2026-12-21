import type { SaleAnimal } from "@/types/animal";

export const shepherds = [
  {
    id: "animal-001",
    slug: "thor",
    name: "Thor",

    purpose: "sale",
    status: "available",

    species: "dog",
    breed: "Pastor-alemão",
    sex: "male",
    size: "large",

    birthDate: "2023-05-15",

    description:
      "Thor é um pastor-alemão atento e equilibrado. Gosta de atividades ao ar livre e demonstra grande interesse pelas interações com seu condutor.",

    personality: ["Atento", "Confiante", "Leal"],

    training: "Obediência básica e socialização",
    lineage: "Linhagem de trabalho",

    images: [
      {
        src: "/images/animals/animal-001/cover.webp",
        alt: "Thor sentado no gramado e olhando para a câmera.",
      },
      {
        src: "/images/animals/animal-001/01.webp",
        alt: "Thor caminhando ao lado de seu condutor em uma área arborizada.",
      },
      {
        src: "/images/animals/animal-001/02.webp",
        alt: "Thor descansando na grama sob a luz do fim de tarde.",
      },
    ],

    featured: true,
  },
  {
    id: "animal-002",
    slug: "athena",
    name: "Athena",

    purpose: "sale",
    status: "available",

    species: "dog",
    breed: "Pastor-alemão",
    sex: "female",
    size: "large",

    birthDate: "2024-02-10",

    description:
      "Athena é uma cadela inteligente, observadora e muito próxima das pessoas com quem convive. Demonstra facilidade de aprendizado e concentração.",

    personality: ["Inteligente", "Observadora", "Afetuosa"],

    training: "Obediência básica",
    lineage: "Linhagem de trabalho",

    images: [
      {
        src: "/images/animals/animal-002/cover.webp",
        alt: "Athena, pastora-alemã de pelagem preta e avermelhada, sentada no gramado com a cabeça levemente inclinada.",
      },
    ],

    featured: true,
  },
  {
    id: "animal-003",
    slug: "ragnar",
    name: "Ragnar",

    purpose: "sale",
    status: "available",

    species: "dog",
    breed: "Pastor-alemão",
    sex: "male",
    size: "large",

    birthDate: "2026-03-20",

    description:
      "Ragnar é um jovem pastor-alemão cheio de energia e curiosidade. Está descobrindo o mundo e construindo seus primeiros vínculos.",

    personality: ["Brincalhão", "Curioso", "Ativo"],

    training: "Socialização inicial",

    images: [
      {
        src: "/images/animals/animal-003/cover.webp",
        alt: "Ragnar, jovem pastor-alemão sentado no gramado, com uma orelha inclinada e expressão curiosa.",
      },
    ],

    featured: true,
  },
  {
    id: "animal-004",
    slug: "freya",
    name: "Freya",

    purpose: "sale",
    status: "available",

    species: "dog",
    breed: "Pastor-alemão",
    sex: "female",
    size: "large",

    birthDate: "2024-08-12",

    description:
      "Freya possui uma personalidade tranquila e gosta de acompanhar seu condutor nas atividades do dia a dia.",

    personality: ["Tranquila", "Companheira", "Atenta"],

    images: [
      {
        src: "/images/animals/animal-004/cover.webp",
        alt: "Freya, pastor-alemão de pelagem preta e dourada, sentada no gramado com a cabeça levemente inclinada.",
      },
    ],

    featured: false,
  },
  {
    id: "animal-005",
    slug: "odin",
    name: "Odin",

    purpose: "sale",
    status: "reserved",

    species: "dog",
    breed: "Pastor-alemão",
    sex: "male",
    size: "large",

    birthDate: "2023-11-25",

    description:
      "Odin é um pastor-alemão determinado, atento e bastante interessado em atividades que estimulam sua capacidade de aprendizado.",

    personality: ["Determinado", "Atento", "Disciplinado"],

    training: "Obediência intermediária",
    lineage: "Linhagem de trabalho",

    images: [
      {
        src: "/images/animals/animal-005/cover.webp",
        alt: "Odin, pastor-alemão de pelagem predominantemente preta, sentado no gramado com postura ereta e olhar atento.",
      },
    ],

    featured: false,
  },
  {
    id: "animal-006",
    slug: "hera",
    name: "Hera",

    purpose: "sale",
    status: "sold",

    species: "dog",
    breed: "Pastor-alemão",
    sex: "female",
    size: "large",

    birthDate: "2023-07-18",

    description:
      "Hera é uma cadela carinhosa e equilibrada, que aprecia a companhia das pessoas e os momentos de interação.",

    personality: ["Carinhosa", "Equilibrada"],

    images: [],

    featured: false,
  },
] as const satisfies readonly SaleAnimal[];
