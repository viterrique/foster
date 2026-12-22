import {
  Brain,
  BriefcaseBusiness,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  House,
  Megaphone,
  MessagesSquare,
  PawPrint,
  ShieldCheck,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";

type TeamItem = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const teamAreas = [
  {
    id: "veterinary",
    title: "Medicina veterinária",
    description:
      "Prevenção, acompanhamento clínico, tratamentos e recuperação dos animais, com o apoio de profissionais e clínicas parceiras.",
    icon: Stethoscope,
  },
  {
    id: "animal-care",
    title: "Manejo e cuidados",
    description:
      "Alimentação, higiene, conforto, enriquecimento ambiental e acompanhamento da rotina de cada animal.",
    icon: PawPrint,
  },
  {
    id: "behavior",
    title: "Comportamento e adestramento",
    description:
      "Educação, socialização e desenvolvimento comportamental, respeitando as características e os limites de cada animal.",
    icon: Brain,
  },
  {
    id: "breeding",
    title: "Criação responsável",
    description:
      "Planejamento e acompanhamento da criação dos pastores-alemães, priorizando a saúde, o equilíbrio e o bem-estar dos cães.",
    icon: ShieldCheck,
  },
  {
    id: "rescue",
    title: "Resgate e adoção",
    description:
      "Resgate, acolhimento, avaliação das famílias, entrevistas e acompanhamento após a adoção.",
    icon: HeartHandshake,
  },
  {
    id: "management",
    title: "Administração e gestão",
    description:
      "Planejamento financeiro, documentação, gestão de pessoas e organização dos recursos da instituição.",
    icon: BriefcaseBusiness,
  },
  {
    id: "maintenance",
    title: "Estrutura e manutenção",
    description:
      "Conservação, limpeza, segurança e manutenção dos ambientes e equipamentos do Foster.",
    icon: House,
  },
  {
    id: "communication",
    title: "Comunicação",
    description:
      "Divulgação dos animais, conscientização sobre guarda responsável e relacionamento com as famílias e a comunidade.",
    icon: Megaphone,
  },
] as const satisfies readonly TeamItem[];

export const teamCommitments = [
  {
    id: "education",
    title: "Capacitação contínua",
    description:
      "Incentivar o aprendizado e o desenvolvimento profissional, promovendo oportunidades periódicas de capacitação e troca de conhecimentos.",
    icon: GraduationCap,
  },
  {
    id: "dialogue",
    title: "Escuta e diálogo",
    description:
      "Construir relações de confiança, valorizando a experiência da equipe e mantendo uma comunicação transparente sobre as decisões da instituição.",
    icon: MessagesSquare,
  },
  {
    id: "well-being",
    title: "Bem-estar emocional",
    description:
      "Reconhecer os desafios emocionais envolvidos no cuidado animal e buscar formas de oferecer acolhimento e apoio psicológico aos profissionais.",
    icon: HeartPulse,
  },
] as const satisfies readonly TeamItem[];
