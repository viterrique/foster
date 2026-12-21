import { ClipboardCheck, HeartHandshake, House, Stethoscope, type LucideIcon } from "lucide-react";

type ShelterCareItem = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const shelterCareItems = [
  {
    id: "individual-care",
    title: "Acolhimento individual",
    description:
      "Conhecer a história, as necessidades e as particularidades de cada animal para oferecer um ambiente adequado à sua espécie e condição.",
    icon: ClipboardCheck,
  },
  {
    id: "veterinary-care",
    title: "Cuidados veterinários",
    description:
      "Buscar acompanhamento veterinário para avaliar as condições de saúde e orientar os cuidados e tratamentos necessários.",
    icon: Stethoscope,
  },
  {
    id: "emotional-recovery",
    title: "Recuperação emocional",
    description:
      "Construir vínculos de confiança por meio de interações respeitosas, estímulos adequados e uma rotina que respeite os limites de cada animal.",
    icon: HeartHandshake,
  },
  {
    id: "adoption-preparation",
    title: "Preparação para adoção",
    description:
      "Conhecer o comportamento e as necessidades de cada animal para encontrar uma família compatível, quando estiver pronto para um novo lar.",
    icon: House,
  },
] as const satisfies readonly ShelterCareItem[];
