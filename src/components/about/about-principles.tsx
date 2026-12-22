import { Compass, Target } from "lucide-react";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { institution } from "@/data/institution";
import { institutionalValues } from "@/data/institutional-values";
import { aboutSectionIds } from "@/config/routes";

export function AboutPrinciples() {
  return (
    <section
      id={aboutSectionIds.principles}
      aria-labelledby="about-principles-title"
      className="bg-sage py-section-compact"
    >
      <Container>
        <SectionHeading
          headingId="about-principles-title"
          eyebrow="Nossos princípios"
          title="O que nos orienta."
          align="center"
        />

        <div className="mx-auto mt-8 grid max-w-5xl divide-y divide-moss/25 md:grid-cols-2 md:divide-x md:divide-y-0 lg:mt-12">
          <div className="flex flex-col items-center pb-8 text-center md:pr-8 md:pb-0 lg:pr-12">
            <Target size={44} strokeWidth={1.5} aria-hidden="true" className="text-saddle-dark" />

            <h3 className="mt-5 text-h3 text-forest">Nossa missão</h3>

            <p className="mt-4 text-body leading-relaxed text-charcoal">{institution.mission}</p>
          </div>

          <div className="flex flex-col items-center pt-8 text-center md:pt-0 md:pl-8 lg:pl-12">
            <Compass size={44} strokeWidth={1.5} aria-hidden="true" className="text-saddle-dark" />

            <h3 className="mt-5 text-h3 text-forest">Nossa visão</h3>

            <p className="mt-4 text-body leading-relaxed text-charcoal">{institution.vision}</p>
          </div>
        </div>

        <div className="mt-8 border-t border-moss/25 pt-8 lg:mt-12 lg:pt-12">
          <h3 className="text-center text-h3 text-forest">Nossos valores</h3>

          <ul className="mt-8 grid gap-x-8 gap-y-6 md:grid-cols-2 md:gap-y-8 lg:mt-10 lg:grid-cols-3 lg:gap-x-4 lg:gap-y-10 min-[68.75rem]:gap-x-12">
            {institutionalValues.map(({ id, title, description, icon: Icon }) => (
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

                <div className="min-w-0 md:mt-4">
                  <h4 className="text-h4 text-balance text-forest">{title}</h4>

                  <p className="mt-2 text-body leading-relaxed text-charcoal md:mt-3">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
