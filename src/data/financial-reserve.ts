import { HeartPulse, RefreshCw, ShieldCheck, type LucideIcon } from "lucide-react";

type FinancialReserveItem = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const financialReserveItems = [
  {
    id: "formation",
    title: "Constituição da reserva",
    description:
      "O planejamento financeiro do Foster deverá prever a destinação de parte dos recursos arrecadados para a formação gradual de uma reserva de segurança, considerando os custos e as responsabilidades da instituição.",
    icon: ShieldCheck,
  },
  {
    id: "usage",
    title: "Utilização responsável",
    description:
      "A reserva poderá ser utilizada em situações emergenciais, despesas extraordinárias e períodos de menor arrecadação, priorizando a saúde, a segurança e a continuidade dos cuidados com os animais.",
    icon: HeartPulse,
  },
  {
    id: "management",
    title: "Gestão e recomposição",
    description:
      "A equipe administrativa será responsável por acompanhar a reserva, avaliar sua adequação às necessidades do Foster e planejar sua recomposição sempre que houver utilização dos recursos.",
    icon: RefreshCw,
  },
] as const satisfies readonly FinancialReserveItem[];

export const financialReserveMessage = {
  title: "Preparados para receber de volta.",
  description:
    "Nosso planejamento financeiro também deverá considerar a possibilidade de reacolhimento dos animais vendidos ou adotados pelo Foster, incluindo transporte, avaliação e os cuidados necessários para que possam recomeçar em segurança.",
} as const;
