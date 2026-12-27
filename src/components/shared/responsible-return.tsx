import Link from "next/link";
import { ArrowRight, HeartHandshake } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { returnNavigation } from "@/data/return-navigation";
import { returnContactData } from "@/lib/return-contact";
import { cn } from "@/lib/cn";

export type ResponsibleReturnProps = {
  className?: string;
  showAction?: boolean;
};

const returnMessages = {
  preparing: "Conheça nosso compromisso e entenda como funcionará o reacolhimento responsável.",

  available: "Converse conosco. Juntos, encontraremos a melhor forma de recebê-lo de volta.",

  unavailable:
    "Nosso compromisso permanece. Consulte as orientações para o reacolhimento responsável.",
} as const;

export function ResponsibleReturn({ className, showAction = true }: ResponsibleReturnProps) {
  return (
    <section
      aria-labelledby="responsible-return-title"
      className={cn("rounded-card bg-sage", "px-6 py-10 sm:px-10 sm:py-12 lg:p-14", className)}
    >
      <div
        className={cn(
          "mx-auto flex max-w-4xl flex-col items-center gap-6",
          "text-center",
          "lg:flex-row lg:items-start lg:justify-center lg:gap-10 lg:text-left",
        )}
      >
        <div className="flex size-20 shrink-0 items-center justify-center rounded-full bg-surface lg:size-24">
          <HeartHandshake size={44} strokeWidth={1.5} aria-hidden="true" className="text-forest" />
        </div>

        <div className="max-w-reading min-w-0">
          <h3 id="responsible-return-title">Nossos portões estarão sempre abertos.</h3>

          <p className="mt-4 text-body text-muted">
            Se, em algum momento, você não puder mais cuidar do seu companheiro, ele poderá voltar
            para o Foster. Independentemente do motivo ou de quanto tempo tenha passado desde a
            venda ou adoção, estaremos aqui para ajudar.
          </p>

          {showAction && (
            <p className="mt-4 text-body font-semibold text-forest">
              {returnMessages[returnContactData.state]}
            </p>
          )}

          {showAction && (
            <Link
              href={returnNavigation.href}
              data-back-to-top-avoid
              className={cn(
                buttonVariants({
                  variant: "primary",
                  size: "md",
                }),
                "mt-8 w-full sm:w-auto",
              )}
            >
              {returnNavigation.label}

              <ArrowRight size={20} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
