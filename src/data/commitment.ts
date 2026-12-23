export type CommitmentStep = {
  id: string;
  title: string;
  description: string;
};

export const commitmentSteps = [
  {
    id: "screening",
    title: "Avaliação de compatibilidade",
    description:
      "Conhecemos sua rotina, suas motivações e o ambiente onde o animal viverá para entender se vocês combinam.",
  },
  {
    id: "interview",
    title: "Entrevista",
    description:
      "Conversamos sobre a personalidade e as necessidades do animal, esclarecemos dúvidas e alinhamos responsabilidades.",
  },
  {
    id: "follow-up",
    title: "Acompanhamento",
    description:
      "Continuamos por perto após a venda ou adoção, acompanhando a adaptação do animal e oferecendo orientação à sua nova família.",
  },
] as const satisfies readonly CommitmentStep[];
