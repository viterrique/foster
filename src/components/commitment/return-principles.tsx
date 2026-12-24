import { returnPrinciples } from "@/data/commitment";

export function ReturnPrinciples() {
  return (
    <ul
      data-back-to-top-avoid
      aria-label="Compromissos do reacolhimento responsável"
      className="mt-10 grid gap-x-8 gap-y-8 lg:mt-12 lg:grid-cols-3 lg:gap-x-6 xl:gap-x-12"
    >
      {returnPrinciples.map(({ id, title, description, icon: Icon }) => (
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
            <h3 className="text-h4 text-balance text-forest">{title}</h3>

            <p className="mt-2 max-w-reading text-body leading-relaxed text-pretty text-muted lg:mt-3">
              {description}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
