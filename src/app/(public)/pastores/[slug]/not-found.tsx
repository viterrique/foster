import Link from "next/link";
import { ArrowRight, PawPrint } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { routes } from "@/config/routes";
import { cn } from "@/lib/cn";

export default function ShepherdNotFound() {
  return (
    <main className="bg-ivory py-section">
      <Container>
        <div className="mx-auto flex max-w-3xl flex-col items-center py-8 text-center lg:py-16">
          <div className="flex size-20 items-center justify-center rounded-full bg-sage lg:size-24">
            <PawPrint size={44} strokeWidth={1.5} aria-hidden="true" className="text-forest" />
          </div>

          <p className="mt-8 text-small font-semibold tracking-widest text-saddle-dark uppercase">
            Perfil não encontrado
          </p>

          <h1 className="mt-4 text-h2 text-heading">Este perfil não está disponível.</h1>

          <p className="mt-6 max-w-reading text-lead text-muted">
            O endereço pode estar incorreto ou este perfil pode não estar mais disponível para
            consulta. Você pode voltar ao catálogo e conhecer os pastores do Foster.
          </p>

          <div className="mt-10 flex w-full flex-col justify-center gap-4 sm:flex-row sm:flex-wrap">
            <Link
              href={routes.shepherdsCatalog}
              className={cn(
                buttonVariants({
                  variant: "primary",
                  size: "md",
                }),
                "w-full sm:w-auto",
              )}
            >
              Conhecer nossos pastores
              <ArrowRight size={20} aria-hidden="true" />
            </Link>

            <Link
              href={routes.home}
              className={cn(
                buttonVariants({
                  variant: "secondary",
                  size: "md",
                }),
                "w-full sm:w-auto",
              )}
            >
              Ir para a página inicial
            </Link>
          </div>
        </div>
      </Container>
    </main>
  );
}
