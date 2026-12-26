import { AccountabilityReports } from "@/components/transparency/accountability-reports";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { transparencySectionIds } from "@/config/routes";
import { accountabilityItems } from "@/data/accountability";
import { cn } from "@/lib/cn";

export function Accountability() {
  return (
    <section
      id={transparencySectionIds.accountability}
      aria-labelledby="accountability-title"
      className="bg-surface py-section-compact"
    >
      <Container>
        <SectionHeading
          data-back-to-top-avoid
          headingId="accountability-title"
          eyebrow="Prestação de contas"
          title="Transparência que se constrói com o tempo."
          description="A cada semestre, pretendemos compartilhar os resultados das nossas atividades, a aplicação dos recursos e os avanços do Foster, permitindo que você acompanhe a evolução do nosso trabalho."
          align="center"
        />

        <ul className="mt-10 grid gap-8 md:grid-cols-2 lg:mt-12 lg:gap-x-16 lg:gap-y-10">
          {accountabilityItems.map(({ id, title, description, icon: Icon }) => (
            <li
              key={id}
              data-back-to-top-avoid
              className={cn(
                "grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-0",
                "md:row-span-2 md:grid-rows-subgrid md:gap-x-5",
              )}
            >
              <div className="row-span-2 flex size-12 shrink-0 items-center justify-center self-start rounded-full bg-sage">
                <Icon size={26} strokeWidth={1.5} aria-hidden="true" className="text-forest" />
              </div>

              <h3 className="col-start-2 text-h4 text-balance text-forest">{title}</h3>

              <p className="col-start-2 mt-3 text-body leading-relaxed text-pretty text-charcoal">
                {description}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-10 lg:mt-12">
          <AccountabilityReports />
        </div>

        <p
          data-back-to-top-avoid
          className="mx-auto mt-6 max-w-reading text-center text-small leading-relaxed text-pretty text-muted"
        >
          A divulgação das informações preservará a privacidade das famílias, dos profissionais e de
          todas as pessoas envolvidas nas atividades do Foster.
        </p>
      </Container>
    </section>
  );
}
