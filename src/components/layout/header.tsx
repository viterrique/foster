import Link from "next/link";

import { DesktopNavigation } from "@/components/layout/desktop-navigation";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";

export function Header() {
  return (
    <header className="border-b border-forest/10 bg-background">
      <Container className="flex min-h-18 items-center justify-between gap-8 md:min-h-24">
        <Link href="/" aria-label="Canil Foster — Página inicial" className="inline-flex shrink-0">
          <Logo size="sm" className="md:h-16" />
        </Link>

        <DesktopNavigation />
      </Container>
    </header>
  );
}
