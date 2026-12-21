import type { CommitmentStep } from "@/data/commitment";

export const acquisitionSteps = [
  {
    id: "interest",
    title: "Manifestação de interesse",
    description:
      "Conheça os perfis dos nossos pastores e identifique aquele que desperta seu interesse. Esse primeiro contato é uma oportunidade para esclarecer dúvidas e conhecer melhor o cão, sem compromisso de aquisição.",
  },
  {
    id: "screening",
    title: "Triagem",
    description:
      "Buscamos conhecer sua rotina, o ambiente onde o cão viverá, sua experiência com animais e a disponibilidade da família para oferecer atenção, exercícios e cuidados diários.",
  },
  {
    id: "interview",
    title: "Entrevista e compatibilidade",
    description:
      "Conversamos sobre suas expectativas, o temperamento do pastor e suas necessidades individuais. Juntos, avaliamos se essa convivência poderá ser positiva para todos.",
  },
  {
    id: "preparation",
    title: "Preparação para a chegada",
    description:
      "Orientamos a família sobre a preparação do ambiente, a alimentação, os cuidados de saúde e os primeiros dias de adaptação do cão ao novo lar.",
  },
  {
    id: "follow-up",
    title: "Acompanhamento",
    description:
      "Mesmo após a aquisição, mantemos contato com a família para acompanhar a adaptação, esclarecer dúvidas e oferecer orientações ao longo da vida do animal.",
  },
] as const satisfies readonly CommitmentStep[];
