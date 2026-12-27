import { routes, type AppRoute } from "@/config/routes";
import { hasReturnContact } from "@/data/contact";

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

export const returnNavigation = {
  label: hasReturnContact ? "Solicitar reacolhimento" : "Conhecer o reacolhimento",
  href: hasReturnContact ? routes.commitmentReturnContact : routes.animalReturn,
} as const satisfies NavigationItem;
