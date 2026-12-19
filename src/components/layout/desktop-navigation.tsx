import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { contactNavigation, mainNavigation } from "@/data/navigation";

export function DesktopNavigation() {
  return (
    <nav aria-label="Navegação principal" className="hidden items-center gap-8 lg:flex xl:gap-12">
      <ul className="flex items-center gap-6 xl:gap-8">
        {mainNavigation.map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              className="inline-flex min-h-11 items-center text-base font-medium text-forest transition-colors duration-200 ease-foster hover:text-saddle-dark"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>

      <Link
        href={contactNavigation.href}
        className={buttonVariants({
          variant: "primary",
          size: "md",
        })}
      >
        {contactNavigation.label}
      </Link>
    </nav>
  );
}
