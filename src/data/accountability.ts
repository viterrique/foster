import { ChartColumn, Dog, HeartHandshake, Sprout, type LucideIcon } from "lucide-react";

type AccountabilityItem = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const accountabilityItems = [
  {
    id: "breeding",
    title: "Criação responsável",
    description:
      "Quantidade de pastores-alemães encaminhados para novas famílias por meio da venda responsável e informações sobre o acompanhamento desses animais.",
    icon: Dog,
  },
  {
    id: "shelter",
    title: "Acolhimento e adoção",
    description:
      "Número de animais acolhidos, recuperados, adotados e reacolhidos, além das iniciativas de apoio às famílias e prevenção ao abandono.",
    icon: HeartHandshake,
  },
  {
    id: "resources",
    title: "Destinação dos recursos",
    description:
      "Informações sobre a aplicação dos recursos nas diferentes categorias de despesas do Foster e a destinação de eventuais doações recebidas.",
    icon: ChartColumn,
  },
  {
    id: "impact",
    title: "Impacto e melhorias",
    description:
      "Evolução das instalações, iniciativas ambientais, capacitação da equipe e avanços na qualidade dos cuidados oferecidos aos animais.",
    icon: Sprout,
  },
] as const satisfies readonly AccountabilityItem[];

export const accountabilityEmptyState = {
  title: "Ainda não há relatórios publicados.",
  description:
    "O Foster está em fase de implantação. Após o início das nossas atividades, os relatórios semestrais serão disponibilizados neste espaço para consulta pública.",
} as const;
