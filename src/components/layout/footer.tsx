import Link from "next/link";
import { HeartHandshake } from "lucide-react";

import { FooterLinks } from "@/components/layout/footer-links";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { footerNavigation, institutionalNavigation, returnNavigation } from "@/data/navigation";
import { cn } from "@/lib/cn";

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

          <nav aria-labelledby="footer-navigation-title">
            <h2 id="footer-navigation-title" className="mb-4 text-lg font-semibold text-ivory">
              Navegação
            </h2>

            <FooterLinks links={footerNavigation} />
          </nav>

          <nav aria-labelledby="footer-institutional-title">
            <h2 id="footer-institutional-title" className="mb-4 text-lg font-semibold text-ivory">
              Institucional
            </h2>

            <FooterLinks links={institutionalNavigation} />
          </nav>

          <div>
            <h2 className="text-lg font-semibold text-ivory">Contato</h2>
          </div>
        </div>

        <section
          aria-labelledby="footer-return-title"
          className="flex flex-col items-center gap-6 border-t border-ivory/20 py-8 text-center lg:flex-row lg:justify-between lg:text-left"
        >
          <div className="flex flex-col items-center gap-4 lg:flex-row">
            <HeartHandshake size={40} aria-hidden="true" className="shrink-0 text-golden" />

            <div className="max-w-xl">
              <h2 id="footer-return-title" className="text-xl font-semibold text-ivory">
                Precisa devolver um animal?
              </h2>

              <p className="mt-2 text-base text-sage">
                Independentemente do motivo ou do tempo que passou, nossas portas estarão sempre
                abertas para receber de volta um animal do Canil Foster.
              </p>
            </div>
          </div>

          <Link
            href={returnNavigation.href}
            className={cn(
              buttonVariants({
                variant: "golden",
                size: "md",
              }),
              "w-full shrink-0 sm:w-auto",
            )}
          >
            {returnNavigation.label}
          </Link>
        </section>

        <div className="border-t border-ivory/20 py-6">
          <p className="text-center text-small text-sage md:text-left">
            © Canil Foster. Todos os direitos reservados.
          </p>
        </div>
      </Container>
    </footer>
  );
}
