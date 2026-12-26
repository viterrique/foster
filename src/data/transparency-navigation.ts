import { routes, type AppRoute } from "@/config/routes";

type TransparencyAnchorRoute = Extract<AppRoute, `${typeof routes.transparency}#${string}`>;

type TransparencyNavigationItem = {
  label: string;
  href: TransparencyAnchorRoute;
  enabled: boolean;
};

const transparencyNavigationConfig = [
  {
    label: "Nosso modelo",
    href: routes.transparencyModel,
    enabled: false,
  },
  {
    label: "Destinação dos recursos",
    href: routes.transparencyResourceAllocation,
    enabled: false,
  },
  {
    label: "Reserva financeira",
    href: routes.transparencyFinancialReserve,
    enabled: false,
  },
  {
    label: "Meio ambiente",
    href: routes.transparencyEnvironment,
    enabled: false,
  },
  {
    label: "Prestação de contas",
    href: routes.transparencyAccountability,
    enabled: false,
  },
  {
    label: "Dúvidas frequentes",
    href: routes.transparencyFAQ,
    enabled: false,
  },
  {
    label: "Documentação",
    href: routes.transparencyDocuments,
    enabled: false,
  },
] as const satisfies readonly TransparencyNavigationItem[];

export const transparencyNavigationItems = transparencyNavigationConfig.filter(
  ({ enabled }) => enabled,
);
