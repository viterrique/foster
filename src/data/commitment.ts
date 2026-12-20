export type CommitmentStep = {
  id: string;
  title: string;
  description: string;
};

export const commitmentSteps = [
  {
    id: "screening",
    title: "Triagem",
    description:
      "Conhecemos sua rotina, o ambiente onde o animal viverá e suas expectativas para entender se vocês combinam.",
  },
  {
    id: "interview",
    title: "Entrevista",
    description:
      "Conversamos sobre a personalidade, as necessidades e os cuidados de cada animal, esclarecendo dúvidas e alinhando responsabilidades.",
  },
  {
    id: "follow-up",
    title: "Acompanhamento",
    description:
      "Continuamos por perto após a venda ou adoção, acompanhando a adaptação do animal e oferecendo orientação à sua nova família.",
  },
] as const satisfies readonly CommitmentStep[];
