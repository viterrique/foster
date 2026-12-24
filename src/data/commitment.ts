import {
  BookOpen,
  ClipboardCheck,
  Clock3,
  Compass,
  HandHeart,
  HeartHandshake,
  House,
  Infinity,
  MessagesSquare,
  UsersRound,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { FAQItem } from "@/types/faq";

export type CommitmentStep = {
  id: string;
  title: string;
  description: string;
};

export type CommitmentTopic = CommitmentStep & {
  icon: LucideIcon;
};

export type ScreeningCriterion = CommitmentTopic;

export type InterviewTopic = CommitmentTopic;

export type ReturnPrinciple = CommitmentTopic;

export type ScreeningFAQItem = {
  id: string;
  question: string;
  answer: string;
};

export const commitmentSteps = [
  {
    id: "screening",
    title: "Avaliação de compatibilidade",
    description:
      "Conhecemos sua rotina, suas motivações e o ambiente onde o animal viverá para entender se vocês combinam.",
  },
  {
    id: "interview",
    title: "Conhecendo a futura família",
    description:
      "Conversamos sobre suas expectativas, compartilhamos a história e as necessidades do animal e esclarecemos as responsabilidades dessa nova etapa.",
  },
  {
    id: "follow-up",
    title: "Acompanhamento",
    description:
      "Continuamos por perto após a venda ou adoção, acompanhando a adaptação do animal e oferecendo orientação à sua nova família.",
  },
] as const satisfies readonly CommitmentStep[];

export const screeningCriteria = [
  {
    id: "motivation",
    title: "Motivação e propósito",
    description:
      "Queremos entender o que aproxima você desse animal, suas expectativas e o papel que ele terá em sua vida.",
    icon: Compass,
  },
  {
    id: "family",
    title: "Família e convivência",
    description:
      "Consideramos a realidade de todos que compartilharão o novo lar, incluindo crianças, outros animais e as particularidades de cada família.",
    icon: UsersRound,
  },
  {
    id: "environment",
    title: "Ambiente e segurança",
    description:
      "Avaliamos se o ambiente oferece segurança, conforto e condições adequadas às necessidades e aos comportamentos naturais de cada espécie.",
    icon: House,
  },
  {
    id: "routine",
    title: "Rotina e disponibilidade",
    description:
      "Buscamos compreender como os cuidados, as atividades e os momentos de convivência farão parte do seu dia a dia.",
    icon: Clock3,
  },
  {
    id: "financial-planning",
    title: "Planejamento financeiro",
    description:
      "Ajudamos você a conhecer os custos envolvidos e a se preparar para os cuidados cotidianos e possíveis emergências veterinárias.",
    icon: Wallet,
  },
  {
    id: "lifelong-commitment",
    title: "Compromisso para toda a vida",
    description:
      "Valorizamos a disposição para cuidar, aprender, participar do acompanhamento e buscar orientação sempre que necessário.",
    icon: HeartHandshake,
  },
] as const satisfies readonly ScreeningCriterion[];

export const screeningFAQ = [
  {
    id: "first-time",
    question: "Posso receber um animal mesmo sem experiência anterior?",
    answer:
      "Sim. Todos nós começamos em algum momento. A disposição para aprender, compreender as necessidades do animal e oferecer os cuidados adequados será considerada durante a avaliação. Nossa intenção é ajudar você a se preparar para essa nova responsabilidade.",
  },
  {
    id: "housing",
    question: "Preciso morar em uma casa com quintal?",
    answer:
      "Não necessariamente. Cada animal possui necessidades diferentes. Consideramos as condições de segurança, o espaço disponível, a rotina de atividades e as oportunidades de convivência. Um apartamento também pode ser um lar adequado, dependendo das características do animal.",
  },
  {
    id: "adaptations",
    question: "E se meu ambiente ainda precisar de adaptações?",
    answer:
      "Quando identificarmos a necessidade de alguma mudança, orientaremos você sobre os ajustes necessários. As adaptações serão de responsabilidade da futura família, e a entrega acontecerá após a confirmação de que o ambiente está preparado para receber o animal.",
  },
  {
    id: "purchase-and-adoption",
    question: "A avaliação é diferente para compra e adoção?",
    answer:
      "Os princípios de cuidado, respeito e responsabilidade são os mesmos. Durante a avaliação, também consideramos as particularidades de cada espécie, a idade, o comportamento, as condições de saúde e, no caso dos pastores-alemães, a finalidade desejada para a aquisição.",
  },
  {
    id: "animal-choice",
    question: "Posso escolher qualquer animal?",
    answer:
      "Sua preferência será sempre considerada. Nossa equipe também poderá apresentar outros animais quando identificar uma possibilidade de convivência mais adequada à sua realidade. Queremos ajudar você a encontrar um companheiro com quem possa construir uma relação duradoura.",
  },
  {
    id: "gifts",
    question: "Posso comprar ou adotar um animal para presentear alguém?",
    answer:
      "A decisão de receber um animal deve contar com a participação e o consentimento de quem assumirá essa responsabilidade. Por isso, não realizaremos entregas destinadas a presentes-surpresa. A pessoa que ficará responsável pelo animal deverá participar de todo o processo.",
  },
  {
    id: "cost",
    question: "Existe algum custo para participar da avaliação?",
    answer:
      "Não. A avaliação de compatibilidade será gratuita e fará parte de todos os processos de aquisição e adoção. Também queremos ajudar você a compreender os custos envolvidos nos cuidados com o animal e a planejar essa nova responsabilidade.",
  },
  {
    id: "reassessment",
    question: "Posso participar novamente caso não seja aprovado?",
    answer:
      "Sim, quando houver possibilidade de adequação. Sabemos que circunstâncias podem mudar e que muitas famílias precisam de tempo para se preparar. Reconhecemos o esforço de quem busca oferecer melhores condições de vida a um animal e estamos dispostos a realizar uma nova avaliação.",
  },
] as const satisfies readonly FAQItem[];

export const interviewTopics = [
  {
    id: "family-story",
    title: "Conhecemos sua história",
    description:
      "Ouvimos suas expectativas, conversamos sobre a rotina da família e buscamos compreender suas dúvidas, experiências e planos para a chegada do novo companheiro.",
    icon: MessagesSquare,
  },
  {
    id: "animal-story",
    title: "Compartilhamos a história do animal",
    description:
      "Apresentamos o histórico conhecido, a personalidade, as condições de saúde e as necessidades individuais do animal, incluindo os desafios que poderão surgir durante a convivência.",
    icon: BookOpen,
  },
  {
    id: "next-steps",
    title: "Preparamos os próximos passos",
    description:
      "Conversamos sobre os cuidados diários, os custos envolvidos, o período de adaptação e as responsabilidades que acompanharão essa relação durante toda a vida.",
    icon: ClipboardCheck,
  },
] as const satisfies readonly InterviewTopic[];

export const followUpSteps = [
  {
    id: "arrival",
    title: "Chegada ao novo lar",
    description:
      "Antes da despedida, prepararemos um guia individual com informações sobre a rotina, a alimentação, os hábitos e os cuidados do animal. Também combinaremos nosso primeiro contato.",
  },
  {
    id: "first-days",
    title: "Primeiros dias",
    description:
      "Queremos saber como foi a chegada, como estão sendo os primeiros momentos em família e ajudar com as dúvidas que surgirem nessa nova rotina.",
  },
  {
    id: "adaptation",
    title: "Período de adaptação",
    description:
      "Acompanharemos a alimentação, o comportamento, o bem-estar emocional e a convivência com os demais integrantes da família, respeitando o tempo de cada animal.",
  },
  {
    id: "first-months",
    title: "Primeiros meses",
    description:
      "Conversaremos sobre o desenvolvimento do animal, as mudanças de comportamento e os desafios da convivência, oferecendo orientações de acordo com suas necessidades.",
  },
  {
    id: "lifelong",
    title: "Durante toda a vida",
    description:
      "Quando todos estiverem adaptados, nossos contatos serão mais espaçados. Ainda assim, queremos saber como vocês estão, celebrar cada aniversário e continuar disponíveis sempre que precisarem.",
  },
] as const satisfies readonly CommitmentStep[];

export const returnPrinciples = [
  {
    id: "without-judgment",
    title: "Sem julgamentos",
    description:
      "Respeitaremos sua história, sua privacidade e a dificuldade dessa decisão. Você poderá compartilhar seus motivos se desejar.",
    icon: HeartHandshake,
  },
  {
    id: "lifelong",
    title: "Por toda a vida",
    description:
      "Nosso compromisso acompanhará cada animal vendido ou adotado no Foster, independentemente de sua idade ou condição de saúde.",
    icon: Infinity,
  },
  {
    id: "free-of-charge",
    title: "Sem custos",
    description:
      "O reacolhimento definitivo será gratuito, sem taxas administrativas ou penalidades pela solicitação do retorno.",
    icon: HandHeart,
  },
] as const satisfies readonly ReturnPrinciple[];

export const returnSteps = [
  {
    id: "contact",
    title: "Entre em contato",
    description:
      "Conte conosco assim que perceber que precisa de ajuda. Você poderá conversar com nossa equipe mesmo que ainda esteja considerando sua decisão ou tenha dúvidas sobre o reacolhimento.",
  },
  {
    id: "conversation",
    title: "Conversamos com você",
    description:
      "Ouviremos sua situação com respeito, compreenderemos as necessidades do animal e identificaremos eventuais urgências. Se desejar, também poderemos avaliar alternativas que permitam a permanência dele em sua família.",
  },
  {
    id: "preparation",
    title: "Preparamos o retorno",
    description:
      "Organizaremos juntos a data, o transporte e os cuidados necessários para que o retorno aconteça de maneira tranquila e segura, dando prioridade às situações de urgência.",
  },
  {
    id: "reception",
    title: "Recebemos seu amigo",
    description:
      "Nossa equipe estará preparada para recebê-lo com carinho e atenção. Você poderá trazer seus pertences e, se desejar, reservar um momento de privacidade para se despedir.",
  },
  {
    id: "new-beginning",
    title: "Um novo começo",
    description:
      "Cada animal receberá uma avaliação individual e terá o tempo necessário para se readaptar. Quando estiver preparado, poderá encontrar uma nova família por meio da adoção responsável. Até lá, continuará sob nossos cuidados.",
  },
] as const satisfies readonly CommitmentStep[];

export const returnFAQ = [
  {
    id: "lifelong-return",
    question: "Posso solicitar o reacolhimento mesmo depois de muitos anos?",
    answer:
      "Sim. Nosso compromisso permanecerá durante toda a vida dos animais vendidos ou adotados no Foster, independentemente do tempo que tenham passado com sua família.",
  },
  {
    id: "return-reason",
    question: "Preciso explicar o motivo da minha decisão?",
    answer:
      "Não. Compartilhar sua experiência poderá nos ajudar a compreender as necessidades do animal e aprimorar nosso trabalho, mas essa decisão será sempre sua.",
  },
  {
    id: "return-cost",
    question: "Existe algum custo para solicitar o reacolhimento?",
    answer:
      "O reacolhimento definitivo será gratuito. Não haverá taxas administrativas ou penalidades pela solicitação do retorno. Nossa equipe também ajudará a organizar o transporte do animal.",
  },
  {
    id: "preventive-support",
    question: "Posso pedir ajuda antes de decidir pelo reacolhimento?",
    answer:
      "Sim. Se desejar, poderemos conversar sobre as dificuldades que você está enfrentando e avaliar alternativas dentro das nossas possibilidades de atuação. Você poderá solicitar o reacolhimento mesmo que prefira não seguir essas alternativas.",
  },
  {
    id: "special-needs",
    question: "O Foster receberá animais idosos, doentes ou com dificuldades comportamentais?",
    answer:
      "Sim. Essas condições serão consideradas na preparação do retorno e na definição dos cuidados necessários. A idade, a condição de saúde ou o comportamento do animal não impedirão seu reacolhimento.",
  },
  {
    id: "after-return",
    question: "O que acontecerá com o animal depois do retorno?",
    answer:
      "Ele receberá cuidados e acompanhamento individualizados durante sua readaptação. Quando estiver preparado, poderá encontrar uma nova família por meio da adoção responsável. Se isso não acontecer, continuará sob nossos cuidados durante toda a sua vida. Nenhum animal reacolhido será colocado novamente à venda.",
  },
  {
    id: "animal-updates",
    question: "Poderei receber notícias depois do reacolhimento?",
    answer:
      "Sim. Se desejar, você poderá receber notícias enquanto o animal permanecer no Foster e ser informado quando ele encontrar uma nova família, respeitando a privacidade dos novos responsáveis.",
  },
  {
    id: "purchase-refund",
    question: "O reacolhimento de um animal adquirido no Foster gera reembolso?",
    answer:
      "O reacolhimento responsável tem como finalidade garantir a segurança e o bem-estar do animal. Sua realização não implica, por si só, o reembolso dos valores pagos na aquisição. Eventuais solicitações relacionadas à compra serão analisadas separadamente, respeitando os direitos assegurados pela legislação vigente.",
  },
] as const satisfies readonly FAQItem[];
