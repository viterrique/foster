import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export type FooterSectionProps = {
  title: string;
  children: ReactNode;
};

export function FooterSection({ title, children }: FooterSectionProps) {
  return (
    <>
      <details className="group border-t border-ivory/20 md:hidden">
        <summary
          data-back-to-top-avoid
          className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 font-heading text-lg font-semibold text-ivory focus-visible:outline-ivory [&::-webkit-details-marker]:hidden"
        >
          {title}

          <ChevronDown
            size={20}
            aria-hidden="true"
            className="shrink-0 text-golden transition-transform duration-200 ease-foster group-open:rotate-180"
          />
        </summary>

        <div className="pb-5">{children}</div>
      </details>

      <div className="hidden md:block">
        <h2 className="mb-4 text-lg font-semibold text-ivory">{title}</h2>

        {children}
      </div>
    </>
  );
}
