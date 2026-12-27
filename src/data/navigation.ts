import { routes, type AppRoute } from "@/config/routes";
import { returnContactData } from "@/lib/return-contact";

export type NavigationItem = {
  label: string;
  href: AppRoute;
};

export const mainNavigation = [
  {
    label: "Início",
    href: routes.home,
  },
  {
    label: "Sobre",
    href: routes.about,
  },
  {
    label: "Pastores",
    href: routes.shepherds,
  },
  {
    label: "Abrigo",
    href: routes.shelter,
  },
  {
    label: "Compromisso",
    href: routes.commitment,
  },
] as const satisfies readonly NavigationItem[];

export const contactNavigation = {
  label: "Fale conosco",
  href: routes.contact,
} as const satisfies NavigationItem;

export const footerNavigation = mainNavigation.filter(({ href }) => href !== routes.commitment);

export const institutionalNavigation = [
  {
    label: "Compromisso Foster",
    href: routes.commitment,
  },
  {
    label: "Transparência",
    href: routes.transparency,
  },
  {
    label: "Contato",
    href: routes.contact,
  },
  {
    label: "Política de Privacidade",
    href: routes.privacy,
  },
] as const satisfies readonly NavigationItem[];

const returnNavigationByState = {
  preparing: {
    label: "Conhecer o reacolhimento",
    href: routes.animalReturn,
  },

  available: {
    label: "Solicitar reacolhimento",
    href: routes.commitmentReturnContact,
  },

  unavailable: {
    label: "Consultar orientações",
    href: routes.commitmentReturnContact,
  },
} as const satisfies Record<typeof returnContactData.state, NavigationItem>;

export const returnNavigation = returnNavigationByState[returnContactData.state];
