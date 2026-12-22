import { Quote } from "lucide-react";
import Image from "next/image";

import { Container } from "@/components/ui/container";
import { institution } from "@/data/institution";

export function AboutMotto() {
  return (
    <section
      aria-labelledby="about-motto-title"
      className="relative isolate overflow-hidden bg-forest py-20 lg:py-28"
    >
      <Image
        src="/images/about/motto.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-forest/80"
      />

      <Container>
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <h2
            id="about-motto-title"
            className="font-body text-small font-semibold tracking-widest text-golden uppercase"
          >
            Nosso lema
          </h2>

          <figure className="mt-8 flex flex-col items-center">
            <Quote
              size={48}
              aria-hidden="true"
              className="fill-golden text-golden"
            />

            <blockquote className="mt-6">
              <p className="font-heading text-quote text-balance text-ivory italic lg:text-[2rem] lg:leading-relaxed">
                {institution.motto}
              </p>
            </blockquote>

            <span
              aria-hidden="true"
              className="mt-8 h-0.5 w-12 rounded-full bg-golden"
            />
          </figure>
        </div>
      </Container>
    </section>
  );
}