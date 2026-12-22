import { routes, type AppRoute } from "@/config/routes";

type AboutAnchorRoute = Extract<AppRoute, `${typeof routes.about}#${string}`>;

type AboutNavigationItem = {
  label: string;
  href: AboutAnchorRoute;
};

export const aboutNavigationItems = [
  {
    label: "Nossa história",
    href: routes.aboutStory,
  },
  {
    label: "Origem do nome",
    href: routes.aboutNameOrigin,
  },
  {
    label: "Nosso propósito",
    href: routes.aboutPurpose,
  },
  {
    label: "Missão e valores",
    href: routes.aboutPrinciples,
  },
  {
    label: "Sustentabilidade",
    href: routes.aboutSustainability,
  },
  {
    label: "Estrutura",
    href: routes.aboutFacilities,
  },
  {
    label: "Equipe",
    href: routes.aboutTeam,
  },
] as const satisfies readonly AboutNavigationItem[];
