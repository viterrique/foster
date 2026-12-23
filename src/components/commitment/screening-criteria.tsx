import { SectionHeading } from "@/components/ui/section-heading";
import { screeningCriteria } from "@/data/commitment";

export function ScreeningCriteria() {
  return (
    <section
      aria-labelledby="screening-criteria-title"
      className="mt-12 border-t border-moss/25 pt-12 lg:mt-16 lg:pt-16"
    >
      <SectionHeading
        as="h3"
        headingId="screening-criteria-title"
        title="O que avaliamos?"
        description="Cada família tem sua própria realidade. Conhecer esses aspectos nos ajuda a encontrar uma relação de cuidado e confiança que faça sentido para todos."
        align="center"
      />

      <ul className="mt-10 grid gap-x-8 gap-y-8 md:grid-cols-2 md:gap-y-10 lg:mt-12 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-12 xl:gap-x-12">
        {screeningCriteria.map(({ id, title, description, icon: Icon }) => (
          <li
            key={id}
            className="flex items-start gap-4 md:flex-col md:items-center md:gap-0 md:text-center"
          >
            <Icon
              size={36}
              strokeWidth={1.5}
              aria-hidden="true"
              className="shrink-0 text-saddle-dark"
            />

            <div className="min-w-0 md:mt-4 md:w-full">
              <h4 className="text-h4 text-balance text-forest md:flex md:min-h-[2lh] md:items-center md:justify-center">
                {title}
              </h4>

              <p className="mt-2 text-body leading-relaxed text-muted md:mt-3">{description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
