import { HeartPulse, House, ShieldCheck, UsersRound, type LucideIcon } from "lucide-react";

export type SustainabilityItem = {
  id: string;
  title: string;
  description: string;
  detailedDescription: string;
  icon: LucideIcon;
};

export const sustainabilityItems = [
  {
    id: "health",
    title: "Saúde e bem-estar",
    description: "Alimentação, vacinação, consultas, tratamentos e recuperação dos animais.",
    detailedDescription:
      "Alimentação adequada, vacinação, consultas veterinárias, exames, medicamentos e tratamentos, incluindo a recuperação dos animais acolhidos e os cuidados preventivos dos pastores-alemães.",
    icon: HeartPulse,
  },
  {
    id: "infrastructure",
    title: "Estrutura e manutenção",
    description: "Energia, água, higiene, equipamentos e conservação dos espaços.",
    detailedDescription:
      "Despesas com água, energia elétrica, higiene, equipamentos, materiais e conservação dos ambientes destinados ao descanso, à recuperação, à convivência e às atividades dos animais.",
    icon: House,
  },
  {
    id: "management",
    title: "Equipe e gestão",
    description: "Remuneração dos profissionais, documentação e despesas administrativas.",
    detailedDescription:
      "Remuneração dos profissionais, encargos, capacitação da equipe, documentação, regularização da instituição e demais despesas administrativas necessárias ao funcionamento do Foster.",
    icon: UsersRound,
  },
  {
    id: "reserve",
    title: "Reserva de segurança",
    description: "Recursos para emergências e para a continuidade dos cuidados com os animais.",
    detailedDescription:
      "Formação de uma reserva financeira para atendimentos emergenciais, despesas inesperadas e períodos de menor arrecadação, buscando preservar a continuidade dos cuidados.",
    icon: ShieldCheck,
  },
] as const satisfies readonly SustainabilityItem[];
