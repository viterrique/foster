import { ArrowDown, ChevronDown, List } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { aboutNavigationItems } from "@/data/about-navigation";

export function AboutNavigation() {
  return (
    <nav
      aria-label="Navegação da página Sobre o Foster"
      className="border-y border-forest/10 bg-sage"
    >
      <Container>
        <div className="hidden py-6 lg:block">
          <p className="text-center text-small font-semibold tracking-widest text-saddle-dark uppercase">
            Explore esta página
          </p>

          <ul className="mt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 xl:gap-x-8">
            {aboutNavigationItems.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-forest transition-colors duration-200 ease-foster hover:text-saddle-dark hover:underline hover:underline-offset-4 focus-visible:outline-forest xl:text-base"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <details className="group lg:hidden">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 text-forest focus-visible:outline-forest [&::-webkit-details-marker]:hidden">
            <span className="flex items-center gap-3">
              <List
                size={22}
                strokeWidth={1.75}
                aria-hidden="true"
                className="shrink-0 text-saddle-dark"
              />

              <span className="text-base font-semibold">Explore esta página</span>
            </span>

            <ChevronDown
              size={20}
              aria-hidden="true"
              className="shrink-0 transition-transform duration-200 ease-foster group-open:rotate-180"
            />
          </summary>

          <ul className="divide-y divide-forest/15 border-t border-forest/15 pb-3">
            {aboutNavigationItems.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="flex min-h-12 items-center justify-between gap-4 rounded-sm py-3 text-base font-medium text-forest transition-colors duration-200 ease-foster hover:text-saddle-dark focus-visible:outline-forest"
                >
                  {label}

                  <ArrowDown
                    size={16}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="shrink-0 text-saddle-dark"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </details>
      </Container>
    </nav>
  );
}
