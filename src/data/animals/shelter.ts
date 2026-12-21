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
      "Mel foi encontrada nas ruas e chegou ao Foster precisando de cuidados e de um lugar seguro para descansar. Durante sua recuperação, foi conquistando todos ao seu redor com sua alegria e seu jeito carinhoso. Hoje, basta ouvir o barulho da guia para se aproximar, abanando o rabo e pronta para mais um passeio.",

    adoptionRequirements: [
      "Ambiente seguro e protegido contra fugas",
      "Disponibilidade para passeios diários",
    ],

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

    rescueStory:
      "Simba chegou ao Foster ainda filhote. Nos primeiros dias, preferia observar tudo do alto de uma prateleira, descobrindo aos poucos os sons e os movimentos ao seu redor. Com o tempo, começou a procurar a companhia dos cuidadores. Hoje, uma de suas formas favoritas de demonstrar confiança é escolher um lugar para descansar bem perto de alguém.",

    adoptionRequirements: [
      "Residência com janelas e sacadas protegidas",
      "Ambiente com espaços para explorar, brincar e descansar",
    ],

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

    rescueStory:
      "Tobias chegou ao Foster quando sua antiga família já não conseguia oferecer o espaço de que ele precisava. Aos poucos, foi explorando cada cantinho do novo ambiente, descobrindo esconderijos e criando sua própria rotina. Quando alguém se senta por perto, costuma se aproximar devagar, com as orelhas atentas e o focinho curioso.",

    adoptionRequirements: [
      "Espaço seguro para se movimentar e explorar",
      "Ambiente protegido e adequado às necessidades da espécie",
      "Disponibilidade para respeitar seu tempo de adaptação",
    ],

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
      "Max viveu parte de sua vida ao lado de uma família que o amava. Quando mudanças na vida de seus responsáveis dificultaram a continuidade dos cuidados, eles procuraram o Foster, e nossos portões se abriram novamente para recebê-lo. Por aqui, Max reencontrou uma rotina tranquila. Seus momentos favoritos continuam sendo os passeios e a companhia de pessoas em quem confia.",

    specialNeeds: ["Acompanhamento veterinário periódico"],

    adoptionRequirements: [
      "Disponibilidade para uma adaptação gradual",
      "Espaço adequado para um cão de grande porte",
      "Disponibilidade para passeios e atividades diárias",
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

    rescueStory:
      "Amora chegou ao Foster depois de passar um período sob os cuidados de uma pessoa que a encontrou sozinha. Desde os primeiros dias, mostrou preferência pelos cantinhos mais tranquilos do abrigo. Aos poucos, encontrou um jeito muito próprio de pedir carinho, aproximando-se devagar e encostando a cabeça na mão de quem está ao seu lado.",

    adoptionRequirements: [
      "Residência com janelas e sacadas protegidas",
      "Ambiente tranquilo com espaços para descanso",
      "Respeito ao seu tempo de adaptação",
    ],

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
