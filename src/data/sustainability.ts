import { HeartPulse, House, ShieldCheck, UsersRound, type LucideIcon } from "lucide-react";

export type SustainabilityItem = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const sustainabilityItems = [
  {
    id: "health",
    title: "Saúde e bem-estar",
    description: "Alimentação, vacinação, consultas, tratamentos e recuperação dos animais.",
    icon: HeartPulse,
  },
  {
    id: "infrastructure",
    title: "Estrutura e manutenção",
    description: "Energia, água, higiene, equipamentos e conservação dos espaços.",
    icon: House,
  },
  {
    id: "management",
    title: "Equipe e gestão",
    description: "Remuneração dos profissionais, documentação e despesas administrativas.",
    icon: UsersRound,
  },
  {
    id: "reserve",
    title: "Reserva de segurança",
    description: "Recursos para emergências e para a continuidade dos cuidados com os animais.",
    icon: ShieldCheck,
  },
] as const satisfies readonly SustainabilityItem[];
