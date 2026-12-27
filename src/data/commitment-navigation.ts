import { routes, type AppRoute } from "@/config/routes";
import { hasReturnContact } from "@/lib/return-contact";

type CommitmentAnchorRoute = Extract<AppRoute, `${typeof routes.commitment}#${string}`>;

type CommitmentNavigationItem = {
  label: string;
  href: CommitmentAnchorRoute;
};

export const commitmentNavigationItems = [
  {
    label: "Nosso processo",
    href: routes.commitmentOverview,
  },
  {
    label: "Avaliação de compatibilidade",
    href: routes.commitmentScreening,
  },
  {
    label: "Entrevista",
    href: routes.commitmentInterview,
  },
  {
    label: "Acompanhamento",
    href: routes.commitmentFollowUp,
  },
  {
    label: "Reacolhimento responsável",
    href: routes.animalReturn,
  },
  {
    label: hasReturnContact ? "Solicitar reacolhimento" : "Atendimento",
    href: routes.commitmentReturnContact,
  },
] as const satisfies readonly CommitmentNavigationItem[];
