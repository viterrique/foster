import { HeartHandshake, ShieldCheck, type LucideIcon } from "lucide-react";

type PurposePillar = {
  id: string;
  title: string;
  icon: LucideIcon;
  paragraphs: readonly string[];
};

export const purposePillars = [
  {
    id: "shelter",
    title: "O sonho de acolher",
    icon: HeartHandshake,
    paragraphs: [
      "Desde o início, o desejo era construir um espaço capaz de receber animais em situação de vulnerabilidade, independentemente de sua espécie.",

      "Um lugar onde cada animal pudesse encontrar segurança, recuperar sua saúde e, respeitando seu próprio tempo, ter a oportunidade de conhecer uma nova família.",

      "Porque toda vida merece respeito e cuidado.",
    ],
  },
  {
    id: "breeding",
    title: "A descoberta da criação responsável",
    icon: ShieldCheck,
    paragraphs: [
      "Durante muito tempo, a comercialização de animais foi motivo de preocupação, especialmente diante de práticas que colocam a reprodução e o lucro acima da saúde e do bem-estar dos cães.",

      "Foi durante as pesquisas sobre educação e adestramento para Zara que surgiu uma nova perspectiva sobre a criação de cães, conduzida com responsabilidade, conhecimento e respeito aos limites de cada animal.",

      "Dessa descoberta nasceu a ideia de unir essas duas paixões.",
    ],
  },
] as const satisfies readonly PurposePillar[];
