export type FacilityImage = {
  id: string;
  src: string;
  alt: string;
};

export const facilityImages = [
  {
    id: "overview",
    src: "/images/facilities/facilities-overview.webp",
    alt: "Vista geral do espaço planejado para o Canil Foster, com edificações de madeira e alvenaria, gramado arborizado e um pastor-alemão.",
  },
  {
    id: "shepherd-area",
    src: "/images/facilities/shepherd-area.webp",
    alt: "Dois pastores alemães correndo em uma área gramada e cercada, com árvores e equipamentos para exercícios.",
  },
  {
    id: "shelter-area",
    src: "/images/facilities/shelter-area.webp",
    alt: "Dois gatos em um ambiente protegido com telas, camas, nichos de madeira e estruturas para escalada.",
  },
] as const satisfies readonly FacilityImage[];
