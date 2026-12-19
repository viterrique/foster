import Link from "next/link";

import { NavigationLink } from "@/components/layout/navigation-link";
import { buttonVariants } from "@/components/ui/button";
import { contactNavigation, mainNavigation } from "@/data/navigation";

export function DesktopNavigation() {
  return (
    <nav aria-label="Navegação principal" className="hidden items-center gap-8 lg:flex xl:gap-12">
      <ul className="flex items-center gap-6 xl:gap-8">
        {mainNavigation.map(({ label, href }) => (
          <li key={href}>
            <NavigationLink href={href}>{label}</NavigationLink>
          </li>
        ))}
      </ul>

      <NavigationLink href={contactNavigation.href} variant="contact">
        {contactNavigation.label}
      </NavigationLink>
    </nav>
  );
}
