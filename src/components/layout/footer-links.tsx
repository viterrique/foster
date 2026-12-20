import Link from "next/link";

import type { NavigationItem } from "@/data/navigation";

export type FooterLinksProps = {
  links: readonly NavigationItem[];
};

export function FooterLinks({ links }: FooterLinksProps) {
  return (
    <ul className="flex flex-col">
      {links.map(({ label, href }) => (
        <li key={href}>
          <Link
            href={href}
            className="inline-flex min-h-11 items-center text-base text-sage transition-colors duration-200 ease-foster hover:text-golden hover:underline hover:underline-offset-4 focus-visible:outline-ivory"
          >
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
