import { FileClock } from "lucide-react";

import { DocumentDownloadItem } from "@/components/shared/document-download-item";
import { EmptyState } from "@/components/ui/empty-state";
import { accountabilityEmptyState } from "@/data/accountability";
import { accountabilityReports } from "@/data/accountability-reports";

export function AccountabilityReports() {
  if (accountabilityReports.length === 0) {
    return (
      <div data-back-to-top-avoid>
        <EmptyState
          icon={FileClock}
          title={accountabilityEmptyState.title}
          description={accountabilityEmptyState.description}
          className="bg-ivory py-8 md:py-8"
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
            <DocumentDownloadItem
              key={`${year}-${semester}`}
              title={title}
              description={`${period} de ${year}`}
              file={file}
              downloadLabel={`Baixar PDF — Relatório do ${title}`}
            />
          );
        })}
      </ul>
    </div>
  );
}
