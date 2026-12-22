const paths = {
  home: "/",
  about: "/sobre",
  shepherds: "/pastores",
  shelter: "/abrigo",
  commitment: "/compromisso",
  transparency: "/transparencia",
  contact: "/contato",
  privacy: "/privacidade",
} as const;

export const routes = {
  ...paths,
  animalReturn: `${paths.commitment}#devolucao`,
  homeContact: `${paths.home}#contato`,
  shepherdsBreed: `${paths.shepherds}#sobre-a-raca`,
  shepherdsCatalog: `${paths.shepherds}#nossos-pastores`,
  shelterMission: `${paths.shelter}#nossa-missao`,
  shelterCatalog: `${paths.shelter}#animais-para-adocao`,
  aboutStory: `${paths.about}#nossa-historia`,
} as const;

export type AppRoute = (typeof routes)[keyof typeof routes];

export const routeBuilders = {
  shepherd: (slug: string) => `${paths.shepherds}/${encodeURIComponent(slug)}`,

  shelterAnimal: (slug: string) => `${paths.shelter}/${encodeURIComponent(slug)}`,
} as const;
