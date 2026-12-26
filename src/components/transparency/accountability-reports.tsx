import { Download, FileClock, FileText } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { accountabilityEmptyState } from "@/data/accountability";
import { accountabilityReports } from "@/data/accountability-reports";
import { cn } from "@/lib/cn";

export function AccountabilityReports() {
  if (accountabilityReports.length === 0) {
    return (
      <div data-back-to-top-avoid>
        <EmptyState
          icon={FileClock}
          title={accountabilityEmptyState.title}
          description={accountabilityEmptyState.description}
          className="bg-ivory"
        />
      </div>
    );
  }

  const reports = [...accountabilityReports].sort(
    (a, b) => b.year - a.year || b.semester - a.semester,
  );

  return (
    <div className="rounded-panel bg-ivory p-6 md:p-8 lg:p-10">
      <h3 data-back-to-top-avoid className="text-h3 text-balance text-forest">
        Relatórios semestrais
      </h3>

      <ul className="mt-6 divide-y divide-forest/15">
        {reports.map(({ year, semester, file }) => {
          const period = semester === 1 ? "Janeiro a junho" : "Julho a dezembro";

          const title = `${semester}º semestre de ${year}`;

          return (
            <li
              key={`${year}-${semester}`}
              data-back-to-top-avoid
              className="flex flex-col gap-5 py-6 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-4">
                <FileText
                  size={32}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="shrink-0 text-saddle-dark"
                />

                <div className="min-w-0">
                  <h4 className="text-h4 text-balance text-forest">{title}</h4>

                  <p className="mt-2 text-body text-muted">
                    {period} de {year}
                  </p>
                </div>
              </div>

              <a
                href={file}
                download
                aria-label={`Baixar relatório do ${title} em PDF`}
                className={cn(
                  buttonVariants({
                    variant: "primary",
                    size: "md",
                  }),
                  "w-full shrink-0 sm:w-auto",
                )}
              >
                <Download size={18} aria-hidden="true" />
                Baixar PDF
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
