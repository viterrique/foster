import { routes } from "@/config/routes";
import type { NavigationItem } from "@/data/navigation";
import { returnContactData } from "@/lib/return-contact";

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
