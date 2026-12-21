import type { CommitmentStep } from "@/data/commitment";

export const adoptionSteps = [
  {
    id: "interest",
    title: "Manifestação de interesse",
    description:
      "Conheça os animais acolhidos pelo Foster, suas histórias e necessidades. Ao encontrar um possível companheiro, você poderá manifestar seu interesse e esclarecer suas dúvidas sobre a adoção.",
  },
  {
    id: "screening",
    title: "Triagem",
    description:
      "Buscamos conhecer sua rotina, o ambiente onde o animal viverá, a disponibilidade da família e as condições para oferecer os cuidados necessários à sua espécie.",
  },
  {
    id: "interview",
    title: "Entrevista e compatibilidade",
    description:
      "Conversamos sobre suas expectativas, experiências e responsabilidades. Juntos, avaliamos se as necessidades e a personalidade do animal são compatíveis com a realidade da sua família.",
  },
  {
    id: "adoption",
    title: "Encontro e adoção",
    description:
      "Quando apropriado, promovemos uma aproximação respeitosa entre o animal e sua futura família. Havendo compatibilidade, orientamos a preparação do ambiente, a formalização da adoção e os primeiros dias no novo lar.",
  },
  {
    id: "follow-up",
    title: "Acompanhamento",
    description:
      "Após a adoção, mantemos contato com a família para acompanhar a adaptação, esclarecer dúvidas e oferecer orientações. Nosso compromisso com o bem-estar do animal continua ao longo de sua vida.",
  },
] as const satisfies readonly CommitmentStep[];
