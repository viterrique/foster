import type { ContactMessages } from "@/types/contact";

export const contactGreeting = "Olá, equipe do Canil Foster!";

export const contactMessages = {
  acquisition: {
    subject: "Interesse na aquisição responsável de um pastor-alemão",

    message: [
      contactGreeting,
      "Tenho interesse em conhecer melhor os pastores-alemães do Foster e gostaria de saber mais sobre o processo de aquisição responsável.",
      "Poderiam me orientar sobre os próximos passos?",
    ].join("\n\n"),

    instagramGuidance:
      "Envie uma mensagem privada informando que deseja conhecer os pastores-alemães e o processo de aquisição responsável.",
  },

  adoption: {
    subject: "Interesse em adoção responsável",

    message: [
      contactGreeting,
      "Gostaria de conhecer os animais disponíveis para adoção e entender como funciona o processo de adoção responsável.",
      "Poderiam me orientar sobre os próximos passos?",
    ].join("\n\n"),

    instagramGuidance:
      "Envie uma mensagem privada informando que deseja conhecer os animais disponíveis e o processo de adoção responsável.",
  },

  followUp: {
    subject: "Acompanhamento de um animal do Foster",

    message: [
      contactGreeting,
      "Recebi um animal do Foster e gostaria de conversar com a equipe sobre sua adaptação e seu bem-estar.",
      "Como podemos dar continuidade ao acompanhamento?",
    ].join("\n\n"),

    instagramGuidance:
      "Envie uma mensagem privada informando que deseja conversar sobre o acompanhamento de um animal recebido do Foster.",
  },

  return: {
    subject: "Solicitação de reacolhimento responsável",

    message: [
      contactGreeting,
      "Preciso conversar sobre a possibilidade de reacolhimento de um animal que recebi do Foster.",
      "Poderiam me orientar sobre como proceder?",
    ].join("\n\n"),

    instagramGuidance:
      "Envie uma mensagem privada informando que precisa conversar sobre o reacolhimento de um animal do Foster.",
  },

  guidance: {
    subject: "Solicitação de orientação e encaminhamento",

    message: [
      contactGreeting,
      "Estou buscando ajuda para uma situação envolvendo um animal e gostaria de saber se o Foster conhece algum profissional ou serviço que possa me auxiliar.",
      "Poderiam me orientar sobre onde procurar atendimento?",
    ].join("\n\n"),

    instagramGuidance:
      "Envie uma mensagem privada descrevendo brevemente a situação para que possamos verificar possíveis encaminhamentos.",
  },

  rescue: {
    subject: "Solicitação de avaliação para resgate",

    message: [
      contactGreeting,
      "Gostaria de informar uma situação envolvendo um animal em condição de vulnerabilidade e saber se o Foster pode avaliar a possibilidade de realizar o resgate.",
      "Quais informações são necessárias para essa avaliação?",
    ].join("\n\n"),

    instagramGuidance:
      "Envie uma mensagem privada descrevendo a situação do animal e a região onde ele se encontra. O atendimento dependerá da avaliação do caso e da capacidade de acolhimento.",
  },

  visit: {
    subject: "Interesse em conhecer as instalações do Foster",

    message: [
      contactGreeting,
      "Gostaria de conhecer as instalações do Foster e saber mais sobre o trabalho desenvolvido pela equipe.",
      "Vocês estão recebendo visitas? Como funciona o agendamento?",
    ].join("\n\n"),

    instagramGuidance:
      "Envie uma mensagem privada para consultar a disponibilidade de visitas e conhecer as condições de agendamento.",
  },

  partnership: {
    subject: "Proposta de parceria com o Canil Foster",

    message: [
      contactGreeting,
      "Tenho interesse em apresentar uma proposta de parceria e conhecer as possibilidades de colaboração com o Foster.",
      "Com quem posso conversar sobre essa iniciativa?",
    ].join("\n\n"),

    instagramGuidance:
      "Envie uma mensagem privada apresentando brevemente sua proposta de parceria e como ela poderia contribuir com o trabalho do Foster.",
  },

  donation: {
    subject: "Interesse em apoiar o trabalho do Foster",

    message: [
      contactGreeting,
      "Gostaria de contribuir com o trabalho desenvolvido pelo Foster e conhecer as formas de apoio disponíveis.",
      "Como posso ajudar neste momento?",
    ].join("\n\n"),

    instagramGuidance:
      "Envie uma mensagem privada para conhecer as formas de contribuição e as necessidades atuais do Foster.",
  },

  careers: {
    subject: "Interesse em trabalhar no Canil Foster",

    message: [
      contactGreeting,
      "Tenho interesse em fazer parte da equipe do Foster e gostaria de saber como posso apresentar meu perfil profissional para oportunidades atuais ou futuras.",
      "Qual é o canal adequado para encaminhar meu currículo?",
    ].join("\n\n"),

    instagramGuidance:
      "Envie uma mensagem privada informando sua área de atuação e solicite orientações sobre o envio do currículo.",
  },

  feedback: {
    subject: "Sugestão ou manifestação sobre o Canil Foster",

    message: [
      contactGreeting,
      "Gostaria de compartilhar uma sugestão, um elogio ou uma preocupação relacionada ao trabalho do Foster.",
      "Como posso encaminhar minha manifestação à equipe responsável?",
    ].join("\n\n"),

    instagramGuidance:
      "Envie uma mensagem privada para compartilhar sua sugestão, seu elogio ou sua preocupação com a equipe.",
  },

  general: {
    subject: "Dúvidas sobre o Canil Foster",

    message: [
      contactGreeting,
      "Gostaria de esclarecer algumas dúvidas sobre o trabalho desenvolvido pelo Foster.",
      "Poderiam me ajudar?",
    ].join("\n\n"),

    instagramGuidance:
      "Envie uma mensagem privada com sua dúvida para que possamos direcionar o atendimento.",
  },
} as const satisfies ContactMessages;
