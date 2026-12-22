import Link from "next/link";

import { DesktopNavigation } from "@/components/layout/desktop-navigation";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { routes } from "@/config/routes";

export function Header() {
  return (
    <header className="site-header border-b border-forest/10 bg-background">
      <Container className="flex flex-wrap items-center justify-between gap-x-8">
        <Link
          id="site-logo"
          href={routes.home}
          aria-label="Canil Foster — Página inicial"
          className="inline-flex min-h-18 shrink-0 items-center md:min-h-24"
        >
          <Logo size="sm" className="md:h-16" />
        </Link>

        <DesktopNavigation />

        <MobileNavigation />
      </Container>
    </header>
  );
}
