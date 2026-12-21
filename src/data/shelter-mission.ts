import { HeartHandshake, HeartPulse, House, type LucideIcon } from "lucide-react";

type ShelterMissionItem = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const shelterMissionItems = [
  {
    id: "welcome",
    title: "Acolher",
    description:
      "Oferecer um ambiente seguro e acolhedor aos animais que precisam de proteção, independentemente da espécie ou de sua história.",
    icon: HeartHandshake,
  },
  {
    id: "recover",
    title: "Recuperar",
    description:
      "Cuidar da saúde física e emocional de cada animal, respeitando suas necessidades e seu próprio tempo de recuperação.",
    icon: HeartPulse,
  },
  {
    id: "find-home",
    title: "Encontrar um lar",
    description:
      "Aproximar cada animal de uma família preparada para recebê-lo, com responsabilidade e acompanhamento após a adoção.",
    icon: House,
  },
] as const satisfies readonly ShelterMissionItem[];
