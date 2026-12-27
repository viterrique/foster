import Link from "next/link";
import { HeartHandshake } from "lucide-react";

import { FooterLinks } from "@/components/layout/footer-links";
import { FooterSection } from "@/components/layout/footer-section";
import { FooterContact, getFooterContactData } from "@/components/layout/footer-contact";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { footerNavigation, institutionalNavigation } from "@/data/navigation";
import { returnNavigation } from "@/data/return-navigation";
import { cn } from "@/lib/cn";
import { routes } from "@/config/routes";

export function Footer() {
  const contactData = getFooterContactData();

  const hasContactSection = contactData !== null;
  return (
    <footer className="bg-forest text-ivory">
      <Container>
        <div
          className={cn(
            "grid grid-cols-1 gap-0 pt-12",
            "md:grid-cols-2 md:gap-10 md:py-16",
            hasContactSection ? "lg:grid-cols-4" : "lg:grid-cols-3",
          )}
        >
          <div
            className={cn(
              "flex flex-col items-center gap-5 pb-10 text-center md:pb-0",
              hasContactSection
                ? "md:items-start md:text-left"
                : "md:max-lg:col-span-2 lg:items-start lg:text-left",
            )}
          >
            <Link
              href={routes.home}
              aria-label="Canil Foster — Página inicial"
              className="inline-flex focus-visible:outline-ivory"
            >
              <Logo variant="inverse" size="lg" />
            </Link>

            <p className="max-w-64 text-base text-sage">
              Nascidos para proteger. Unidos pelo cuidado.
            </p>
          </div>

          <nav aria-label="Navegação do rodapé">
            <FooterSection title="Navegação">
              <FooterLinks links={footerNavigation} />
            </FooterSection>
          </nav>

          <nav aria-label="Institucional">
            <FooterSection title="Institucional">
              <FooterLinks links={institutionalNavigation} />
            </FooterSection>
          </nav>

          {contactData && (
            <div className="min-w-0">
              <FooterSection title="Contato">
                <FooterContact data={contactData} />
              </FooterSection>
            </div>
          )}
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
            data-back-to-top-avoid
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

        <div className="border-t border-ivory/20 pt-6 pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] md:pb-6">
          <p className="text-center text-small text-sage md:text-left">
            © Canil Foster. Todos os direitos reservados.
          </p>
        </div>
      </Container>
    </footer>
  );
}
