import { Quote } from "lucide-react";

import { institution } from "@/data/institution";

export function ScreeningMessage() {
  const { emphasis, continuation } = institution.screeningMessage;

  return (
    <div className="mt-12 rounded-panel bg-sage px-5 py-10 sm:px-8 md:py-12 lg:mt-16 lg:px-16 lg:py-16">
      <div
        data-back-to-top-avoid
        className="mx-auto flex max-w-3xl flex-col items-center text-center"
      >
        <Quote size={40} aria-hidden="true" className="fill-golden text-golden md:size-12" />

        <p className="mt-5 font-heading text-h3 font-semibold text-balance text-forest md:mt-6">
          {emphasis}
        </p>

        <p className="mt-4 font-heading text-quote text-balance text-forest italic">
          {continuation}
        </p>

        <span aria-hidden="true" className="mt-6 h-0.5 w-12 rounded-full bg-golden md:mt-8" />
      </div>
    </div>
  );
}
