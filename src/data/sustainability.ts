import { HeartPulse, House, ShieldCheck, UsersRound, type LucideIcon } from "lucide-react";

export type SustainabilityItem = {
  id: string;
  title: string;
  description: string;
  detailedDescription: string;
  expenses: readonly string[];
  icon: LucideIcon;
};

export const sustainabilityItems = [
  {
    id: "health",
    title: "Saúde e bem-estar",
    description: "Alimentação, vacinação, consultas, tratamentos e recuperação dos animais.",
    detailedDescription:
      "Alimentação adequada, vacinação, consultas veterinárias, exames, medicamentos e tratamentos, incluindo a recuperação dos animais acolhidos e os cuidados preventivos dos pastores-alemães.",
    expenses: [
      "Rações, alimentação especializada e suplementação.",
      "Vacinação, vermifugação e controle de parasitas.",
      "Consultas, exames, medicamentos e procedimentos veterinários.",
      "Reabilitação, enriquecimento ambiental e acompanhamento comportamental.",
    ],
    icon: HeartPulse,
  },
  {
    id: "infrastructure",
    title: "Estrutura e manutenção",
    description: "Energia, água, higiene, equipamentos e conservação dos espaços.",
    detailedDescription:
      "Despesas com água, energia elétrica, higiene, equipamentos, materiais e conservação dos ambientes destinados ao descanso, à recuperação, à convivência e às atividades dos animais.",
    expenses: [
      "Consumo de água, energia elétrica e demais serviços essenciais.",
      "Produtos de limpeza, higienização e descarte adequado de resíduos.",
      "Manutenção das instalações, cercas, equipamentos e áreas de convivência.",
      "Transporte de animais, combustível e manutenção de veículos.",
    ],
    icon: House,
  },
  {
    id: "management",
    title: "Equipe e gestão",
    description: "Remuneração dos profissionais, documentação e despesas administrativas.",
    detailedDescription:
      "Remuneração dos profissionais, encargos, capacitação da equipe, documentação, regularização da instituição e demais despesas administrativas necessárias ao funcionamento do Foster.",
    expenses: [
      "Salários, benefícios e encargos dos profissionais.",
      "Capacitação, treinamentos e desenvolvimento da equipe.",
      "Serviços contábeis, administrativos e assessoria jurídica.",
      "Documentação, licenças, registros e regularização da instituição.",
    ],
    icon: UsersRound,
  },
  {
    id: "reserve",
    title: "Reserva de segurança",
    description: "Recursos para emergências e para a continuidade dos cuidados com os animais.",
    detailedDescription:
      "Formação de uma reserva financeira para atendimentos emergenciais, despesas inesperadas e períodos de menor arrecadação, buscando preservar a continuidade dos cuidados.",
    expenses: [
      "Atendimentos veterinários emergenciais.",
      "Reparos urgentes e substituição de equipamentos essenciais.",
      "Manutenção das atividades em períodos de menor arrecadação.",
      "Necessidades extraordinárias relacionadas ao reacolhimento de animais.",
    ],
    icon: ShieldCheck,
  },
] as const satisfies readonly SustainabilityItem[];
