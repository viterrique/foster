import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { routes } from "@/config/routes";
import { commitmentSteps } from "@/data/commitment";
import { cn } from "@/lib/cn";
import { ResponsibleReturn } from "@/components/shared/responsible-return";

export function Commitment() {
  return (
    <section aria-labelledby="commitment-title" className="bg-background py-section">
      <Container>
        <SectionHeading
          headingId="commitment-title"
          eyebrow="Compromisso Foster"
          title="Nosso cuidado vai além dos portões."
          description="Toda venda ou adoção passa por um processo responsável, pensado para o bem-estar de cada animal e de sua futura família."
          align="center"
        />

        <ol className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-8">
          {commitmentSteps.map(({ id, title, description }, index) => (
            <li
              key={id}
              className={cn(
                "relative flex items-start gap-5",
                "lg:flex-col lg:items-center lg:text-center",
                "after:absolute after:bg-sage after:content-['']",
                "after:top-7 after:left-7 after:w-0.5",
                "after:h-[calc(100%+2.5rem)]",
                "after:-translate-x-1/2",
                "last:after:hidden",
                "lg:after:top-8 lg:after:left-1/2",
                "lg:after:h-0.5 lg:after:w-[calc(100%+2rem)]",
                "lg:after:translate-x-0 lg:after:-translate-y-1/2",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "relative z-10 flex size-14 shrink-0",
                  "items-center justify-center rounded-full",
                  "bg-forest font-heading text-h4 text-ivory",
                  "lg:size-16",
                )}
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0">
                <h3 className="text-h4">{title}</h3>

                <p className="mt-3 max-w-reading text-body text-muted">{description}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex justify-center">
          <Link
            href={routes.commitment}
            data-back-to-top-avoid
            className={cn(
              buttonVariants({
                variant: "secondary",
                size: "md",
              }),
              "w-full sm:w-auto",
            )}
          >
            Conheça o Compromisso Foster
            <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>

        <ResponsibleReturn className="mt-16 lg:mt-20" />
      </Container>
    </section>
  );
}
