import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { routes } from "@/config/routes";
import { sustainabilityItems } from "@/data/sustainability";
import { cn } from "@/lib/cn";

export function Sustainability() {
  return (
    <section aria-labelledby="sustainability-title" className="bg-forest py-section">
      <Container>
        <SectionHeading
          headingId="sustainability-title"
          eyebrow="Nossa sustentabilidade"
          title="Cada venda ajuda a cuidar de outras vidas."
          description="Nosso compromisso é destinar os recursos da venda dos pastores-alemães à manutenção do canil e do abrigo, garantindo a continuidade dos cuidados com todos os animais."
          align="center"
          tone="inverse"
        />

        <ul className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {sustainabilityItems.map(({ id, title, description, icon: Icon }) => (
            <li
              key={id}
              className="flex items-start gap-4 md:flex-col md:items-center md:text-center"
            >
              <Icon
                size={40}
                strokeWidth={1.5}
                aria-hidden="true"
                className="shrink-0 text-golden"
              />

              <div>
                <h3 className="text-h4 text-ivory lg:min-h-[2lh]">{title}</h3>

                <p className="mt-3 text-body text-sage">{description}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex justify-center">
          <Link
            href={routes.transparency}
            data-back-to-top-avoid
            className={cn(
              buttonVariants({
                variant: "outlineLight",
                size: "md",
              }),
              "w-full sm:w-auto",
            )}
          >
            Conheça nossa transparência
            <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
