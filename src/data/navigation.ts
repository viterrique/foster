export type NavigationItem = {
  label: string;
  href: string;
};

export const mainNavigation = [
  {
    label: "Início",
    href: "/",
  },
  {
    label: "Sobre",
    href: "/sobre",
  },
  {
    label: "Pastores",
    href: "/pastores",
  },
  {
    label: "Abrigo",
    href: "/abrigo",
  },
  {
    label: "Compromisso",
    href: "/compromisso",
  },
] as const satisfies readonly NavigationItem[];

export const contactNavigation = {
  label: "Fale conosco",
  href: "/contato",
} as const satisfies NavigationItem;

export const footerNavigation = mainNavigation.filter(({ href }) => href !== "/compromisso");

export const institutionalNavigation = [
  {
    label: "Compromisso Foster",
    href: "/compromisso",
  },
  {
    label: "Transparência",
    href: "/transparencia",
  },
  {
    label: "Política de Privacidade",
    href: "/privacidade",
  },
] as const satisfies readonly NavigationItem[];

export const returnNavigation = {
  label: "Solicitar devolução",
  href: "/compromisso#devolucao",
} as const satisfies NavigationItem;
