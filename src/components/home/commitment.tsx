import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { CommitmentTimeline } from "@/components/shared/commitment-timeline";
import { ResponsibleReturn } from "@/components/shared/responsible-return";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { routes } from "@/config/routes";
import { commitmentSteps } from "@/data/commitment";
import { cn } from "@/lib/cn";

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

        <CommitmentTimeline steps={commitmentSteps} className="mt-12" />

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
