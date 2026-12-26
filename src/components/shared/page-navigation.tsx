import { ArrowDown, ChevronDown, List } from "lucide-react";

import { Container } from "@/components/ui/container";
import type { NavigationItem } from "@/data/navigation";
import { cn } from "@/lib/cn";

export type PageNavigationProps = {
  ariaLabel: string;
  title?: string;
  items: readonly NavigationItem[];
  desktopLayout?: "default" | "balanced";
};

export function PageNavigation({
  ariaLabel,
  title = "Explore esta página",
  items,
  desktopLayout = "default",
}: PageNavigationProps) {
  if (items.length === 0) return null;

  const isBalanced = desktopLayout === "balanced" && items.length === 7;

  return (
    <nav aria-label={ariaLabel} className="border-y border-forest/10 bg-sage">
      <Container>
        <div className="hidden py-6 lg:block">
          <p className="text-center text-small font-semibold tracking-widest text-saddle-dark uppercase">
            {title}
          </p>

          <ul
            className={cn(
              "mt-3 items-center gap-y-2",
              isBalanced
                ? "mx-auto grid max-w-5xl grid-cols-8 gap-x-2 xl:gap-x-4"
                : "flex flex-wrap justify-center gap-x-6 xl:gap-x-8",
            )}
          >
            {items.map(({ label, href }) => (
              <li
                key={href}
                className={cn(
                  isBalanced && "col-span-2 flex justify-center [&:nth-child(5)]:col-start-2",
                )}
              >
                <a
                  href={href}
                  data-back-to-top-avoid
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-sm",
                    "text-sm font-semibold text-forest xl:text-base",
                    "transition-colors duration-200 ease-foster",
                    "hover:text-saddle-dark hover:underline hover:underline-offset-4",
                    "focus-visible:outline-forest motion-reduce:transition-none",
                    isBalanced && "justify-center text-center text-balance",
                  )}
                >
                  {label}
                </a>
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
              strokeWidth={1.75}
              aria-hidden="true"
              className="shrink-0 text-saddle-dark transition-transform duration-200 ease-foster group-open:rotate-180 motion-reduce:transition-none"
            />
          </summary>

          <ul className="divide-y divide-forest/15 border-t border-forest/15 pb-3">
            {items.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  data-back-to-top-avoid
                  className="flex min-h-12 items-center justify-between gap-4 rounded-sm py-3 text-base font-medium text-forest transition-colors duration-200 ease-foster hover:text-saddle-dark focus-visible:outline-forest motion-reduce:transition-none"
                >
                  <span className="min-w-0 text-balance">{label}</span>

                  <ArrowDown
                    size={16}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="shrink-0 text-saddle-dark"
                  />
                </a>
              </li>
            ))}
          </ul>
        </details>
      </Container>
    </nav>
  );
}
