export type FacilityImage = {
  id: string;
  src: string;
  alt: string;
  title: string;
  description: string;
};

export const facilityImages = [
  {
    id: "overview",
    src: "/images/facilities/facilities-overview.webp",
    alt: "Vista geral do espaço planejado para o Canil Foster, com edificações de madeira e alvenaria, gramado arborizado e um pastor-alemão.",
    title: "O espaço Foster",
    description:
      "Imaginamos uma estrutura integrada à natureza, com ambientes arejados, áreas verdes e espaços seguros para descanso, convivência e cuidados diários, respeitando os limites da instituição e as necessidades de cada animal.",
  },
  {
    id: "shepherd-area",
    src: "/images/facilities/shepherd-area.webp",
    alt: "Dois pastores alemães correndo em uma área gramada e cercada, com árvores e equipamentos para exercícios.",
    title: "Área dos pastores",
    description:
      "Planejamos ambientes que favoreçam o desenvolvimento físico e emocional dos pastores-alemães, com espaços para descanso, exercícios, socialização, brincadeiras e atividades de treinamento responsável.",
  },
  {
    id: "shelter-area",
    src: "/images/facilities/shelter-area.webp",
    alt: "Dois gatos em um ambiente protegido com telas, camas, nichos de madeira e estruturas para escalada.",
    title: "Espaço de acolhimento",
    description:
      "Queremos oferecer ambientes adaptados às necessidades de cada espécie, respeitando o estado de saúde, o comportamento e o tempo de recuperação de cada animal até que esteja preparado para encontrar uma nova família.",
  },
] as const satisfies readonly FacilityImage[];
