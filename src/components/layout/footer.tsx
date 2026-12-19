import Link from "next/link";

import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";

export function Footer() {
  return (
    <footer className="bg-forest text-ivory">
      <Container>
        <div className="grid grid-cols-1 gap-10 py-12 md:grid-cols-2 md:py-16 lg:grid-cols-4">
          <div className="flex flex-col items-center gap-5 text-center md:items-start md:text-left">
            <Link
              href="/"
              aria-label="Canil Foster — Página inicial"
              className="inline-flex focus-visible:outline-ivory"
            >
              <Logo variant="inverse" size="lg" />
            </Link>

            <p className="max-w-64 text-base text-sage">
              Nascidos para proteger. Unidos pelo cuidado.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ivory">Navegação</h2>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ivory">Institucional</h2>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ivory">Contato</h2>
          </div>
        </div>

        <div className="border-t border-ivory/20 py-6">
          <p className="text-center text-small text-sage md:text-left">
            © Canil Foster. Todos os direitos reservados.
          </p>
        </div>
      </Container>
    </footer>
  );
}
