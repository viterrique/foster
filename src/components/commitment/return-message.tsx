import { HouseHeart } from "lucide-react";

import { ReturnContact } from "@/components/shared/return-contact";
import { commitmentSectionIds } from "@/config/routes";
import { institution } from "@/data/institution";

export function ReturnMessage() {
  const { title, paragraphs, closing } = institution.returnMessage;

  return (
    <section
      aria-labelledby="return-message-title"
      className="mt-12 rounded-panel bg-sage px-5 py-10 sm:px-8 md:py-12 lg:mt-16 lg:px-16 lg:py-16"
    >
      <div
        data-back-to-top-avoid
        className="mx-auto flex max-w-3xl flex-col items-center text-center"
      >
        <HouseHeart
          size={40}
          strokeWidth={1.5}
          aria-hidden="true"
          className="text-forest md:size-12"
        />

        <h3 id="return-message-title" className="mt-5 text-h3 text-balance text-forest md:mt-6">
          {title}
        </h3>

        <div className="mt-6 max-w-reading space-y-4 text-body leading-relaxed text-pretty text-muted">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <span aria-hidden="true" className="mt-6 h-0.5 w-12 rounded-full bg-golden md:mt-8" />

        <p className="mt-6 font-heading text-quote text-balance text-forest italic md:mt-8">
          {closing}
        </p>

        <ReturnContact id={commitmentSectionIds.returnContact} />
      </div>
    </section>
  );
}
