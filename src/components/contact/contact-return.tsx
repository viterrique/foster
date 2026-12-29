import Link from "next/link";
import { ArrowRight, HouseHeart } from "lucide-react";

import { ReturnContact } from "@/components/shared/return-contact";
import { Container } from "@/components/ui/container";
import { contactSectionIds, routes } from "@/config/routes";
import { contactReturnContent } from "@/data/contact";
import { cn } from "@/lib/cn";

type ContactReturnProps = {
  hasServices: boolean;
};

export function ContactReturn({ hasServices }: ContactReturnProps) {
  const { eyebrow, title, description, reassurance, commitmentLinkLabel } = contactReturnContent;

  return (
    <section
      id={contactSectionIds.animalReturn}
      aria-labelledby="contact-return-title"
      className={cn("bg-background pb-section-compact", !hasServices && "pt-section-compact")}
    >
      <Container>
        <div
          className={cn(
            "rounded-panel bg-sage",
            "px-5 py-10",
            "sm:px-8 md:py-12",
            "lg:px-16 lg:py-16",
          )}
        >
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <div data-back-to-top-avoid className="flex flex-col items-center">
              <HouseHeart
                size={40}
                strokeWidth={1.5}
                aria-hidden="true"
                className="text-forest md:size-12"
              />

              <p className="mt-5 text-small font-semibold tracking-widest text-saddle-dark uppercase">
                {eyebrow}
              </p>

              <h2
                id="contact-return-title"
                className={cn(
                  "mt-3 text-h2 text-balance text-forest",
                  "max-[360px]:text-[1.75rem]",
                )}
              >
                {title}
              </h2>

              <p className="mt-5 max-w-reading text-body leading-relaxed text-pretty text-muted">
                {description}
              </p>

              <span aria-hidden="true" className="mt-6 h-0.5 w-12 rounded-full bg-golden" />

              <p className="mt-6 max-w-reading font-heading text-xl leading-relaxed text-balance text-forest italic md:text-2xl">
                {reassurance}
              </p>
            </div>

            <ReturnContact />

            <div className="mt-6 md:mt-8">
              <Link
                href={routes.animalReturn}
                data-back-to-top-avoid
                className={cn(
                  "inline-flex min-h-11 items-center justify-center gap-2",
                  "font-semibold text-balance text-forest",
                  "underline-offset-4 transition-colors duration-200",
                  "hover:text-saddle-dark hover:underline",
                  "focus-visible:outline-forest",
                  "motion-reduce:transition-none",
                )}
              >
                {commitmentLinkLabel}

                <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
