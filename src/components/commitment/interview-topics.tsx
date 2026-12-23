import { SectionHeading } from "@/components/ui/section-heading";
import { interviewTopics } from "@/data/commitment";

export function InterviewTopics() {
  return (
    <section
      aria-labelledby="interview-topics-title"
      className="mt-12 border-t border-moss/25 pt-12 lg:mt-16 lg:pt-16"
    >
      <SectionHeading
        as="h3"
        headingId="interview-topics-title"
        title="O que acontece nesse encontro?"
        align="center"
      />

      <ul className="mt-10 grid gap-x-8 gap-y-8 lg:mt-12 lg:grid-cols-3 lg:gap-x-6 xl:gap-x-12">
        {interviewTopics.map(({ id, title, description, icon: Icon }) => (
          <li
            key={id}
            className="flex items-start gap-4 lg:flex-col lg:items-center lg:gap-0 lg:text-center"
          >
            <Icon
              size={36}
              strokeWidth={1.5}
              aria-hidden="true"
              className="shrink-0 text-saddle-dark"
            />

            <div className="min-w-0 lg:mt-4 lg:w-full">
              <h4 className="text-h4 text-balance text-forest lg:flex lg:min-h-[2lh] lg:items-center lg:justify-center">
                {title}
              </h4>

              <p className="mt-2 max-w-reading text-body leading-relaxed text-muted lg:mt-3">
                {description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
