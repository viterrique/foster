import { ArrowDown, ChevronDown, List } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import type { NavigationItem } from "@/data/navigation";

export type PageNavigationProps = {
  ariaLabel: string;
  title?: string;
  items: readonly NavigationItem[];
};

export function PageNavigation({
  ariaLabel,
  title = "Explore esta página",
  items,
}: PageNavigationProps) {
  if (items.length === 0) return null;

  return (
    <nav aria-label={ariaLabel} className="border-y border-forest/10 bg-sage">
      <Container>
        <div className="hidden py-6 lg:block">
          <p className="text-center text-small font-semibold tracking-widest text-saddle-dark uppercase">
            {title}
          </p>

          <ul className="mt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 xl:gap-x-8">
            {items.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  data-back-to-top-avoid
                  className="inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-forest transition-colors duration-200 ease-foster hover:text-saddle-dark hover:underline hover:underline-offset-4 focus-visible:outline-forest motion-reduce:transition-none xl:text-base"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <details className="group lg:hidden">
          <summary
            data-back-to-top-avoid
            className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 text-forest focus-visible:outline-forest [&::-webkit-details-marker]:hidden"
          >
            <span className="flex items-center gap-3">
              <List
                size={22}
                strokeWidth={1.75}
                aria-hidden="true"
                className="shrink-0 text-saddle-dark"
              />

              <span className="text-base font-semibold">{title}</span>
            </span>

            <ChevronDown
              size={20}
              aria-hidden="true"
              className="shrink-0 transition-transform duration-200 ease-foster group-open:rotate-180 motion-reduce:transition-none"
            />
          </summary>

          <ul className="divide-y divide-forest/15 border-t border-forest/15 pb-3">
            {items.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  data-back-to-top-avoid
                  className="flex min-h-12 items-center justify-between gap-4 rounded-sm py-3 text-base font-medium text-forest transition-colors duration-200 ease-foster hover:text-saddle-dark focus-visible:outline-forest motion-reduce:transition-none"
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
