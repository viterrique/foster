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

export const aboutSectionIds = {
  story: "nossa-historia",
  nameOrigin: "origem-do-nome",
  purpose: "nosso-proposito",
  principles: "principios",
  sustainability: "sustentabilidade",
  facilities: "estrutura",
  team: "equipe",
} as const;

export const commitmentSectionIds = {
  overview: "nosso-processo",
  screening: "avaliacao-de-compatibilidade",
  interview: "entrevista",
  followUp: "acompanhamento",
  animalReturn: "devolucao",
  returnContact: "contato-reacolhimento",
} as const;

export const transparencySectionIds = {
  model: "modelo-de-sustentabilidade",
  resourceAllocation: "destinacao-dos-recursos",
  financialReserve: "reserva-financeira",
  environment: "sustentabilidade-ambiental",
  accountability: "prestacao-de-contas",
  faq: "duvidas-frequentes",
  documents: "documentacao",
} as const;

export const contactSectionIds = {
  services: "atendimentos",
  animalReturn: "reacolhimento",
  information: "informacoes",
} as const;

export const routes = {
  ...paths,

  animalReturn: `${paths.commitment}#${commitmentSectionIds.animalReturn}`,
  homeContact: `${paths.home}#contato`,

  shepherdsBreed: `${paths.shepherds}#sobre-a-raca`,
  shepherdsCatalog: `${paths.shepherds}#nossos-pastores`,

  shelterMission: `${paths.shelter}#nossa-missao`,
  shelterCatalog: `${paths.shelter}#animais-para-adocao`,

  aboutStory: `${paths.about}#${aboutSectionIds.story}`,
  aboutNameOrigin: `${paths.about}#${aboutSectionIds.nameOrigin}`,
  aboutPurpose: `${paths.about}#${aboutSectionIds.purpose}`,
  aboutPrinciples: `${paths.about}#${aboutSectionIds.principles}`,
  aboutSustainability: `${paths.about}#${aboutSectionIds.sustainability}`,
  aboutFacilities: `${paths.about}#${aboutSectionIds.facilities}`,
  aboutTeam: `${paths.about}#${aboutSectionIds.team}`,

  commitmentOverview: `${paths.commitment}#${commitmentSectionIds.overview}`,
  commitmentScreening: `${paths.commitment}#${commitmentSectionIds.screening}`,
  commitmentInterview: `${paths.commitment}#${commitmentSectionIds.interview}`,
  commitmentFollowUp: `${paths.commitment}#${commitmentSectionIds.followUp}`,
  commitmentReturnContact: `${paths.commitment}#${commitmentSectionIds.returnContact}`,

  transparencyModel: `${paths.transparency}#${transparencySectionIds.model}`,
  transparencyResourceAllocation: `${paths.transparency}#${transparencySectionIds.resourceAllocation}`,
  transparencyFinancialReserve: `${paths.transparency}#${transparencySectionIds.financialReserve}`,
  transparencyEnvironment: `${paths.transparency}#${transparencySectionIds.environment}`,
  transparencyAccountability: `${paths.transparency}#${transparencySectionIds.accountability}`,
  transparencyFAQ: `${paths.transparency}#${transparencySectionIds.faq}`,
  transparencyDocuments: `${paths.transparency}#${transparencySectionIds.documents}`,

  contactServices: `${paths.contact}#${contactSectionIds.services}`,
  contactReturn: `${paths.contact}#${contactSectionIds.animalReturn}`,
  contactInformation: `${paths.contact}#${contactSectionIds.information}`,
} as const;

export type AppRoute = (typeof routes)[keyof typeof routes];

export const routeBuilders = {
  shepherd: (slug: string) => `${paths.shepherds}/${encodeURIComponent(slug)}`,

  shelterAnimal: (slug: string) => `${paths.shelter}/${encodeURIComponent(slug)}`,
} as const;
