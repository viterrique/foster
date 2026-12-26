import { Download, Files, FileText } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import {
  documentCategories,
  transparencyDocuments,
  transparencyDocumentsEmptyState,
} from "@/data/transparency-documents";
import { cn } from "@/lib/cn";

export function DocumentList() {
  if (transparencyDocuments.length === 0) {
    return (
      <div data-back-to-top-avoid>
        <EmptyState
          icon={Files}
          title={transparencyDocumentsEmptyState.title}
          description={transparencyDocumentsEmptyState.description}
          className="bg-ivory"
        />
      </div>
    );
  }

  return (
    <div className="space-y-10 lg:space-y-12">
      {documentCategories.map((category) => {
        const documents = transparencyDocuments.filter(
          (document) => document.category === category.id,
        );

        if (documents.length === 0) return null;

        return (
          <div key={category.id} className="rounded-panel bg-ivory p-6 md:p-8 lg:p-10">
            <h3 data-back-to-top-avoid className="text-h3 text-balance text-forest">
              {category.title}
            </h3>

            <ul className="mt-6 divide-y divide-forest/15">
              {documents.map(({ id, title, description, file }) => (
                <li
                  key={id}
                  data-back-to-top-avoid
                  className="flex flex-col gap-5 py-6 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-start gap-4">
                    <FileText
                      size={32}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="shrink-0 text-saddle-dark"
                    />

                    <div className="min-w-0">
                      <h4 className="text-h4 text-balance text-forest">{title}</h4>

                      {description && (
                        <p className="mt-2 text-body text-pretty text-muted">{description}</p>
                      )}
                    </div>
                  </div>

                  <a
                    href={file}
                    download
                    aria-label={`Baixar PDF — ${title}`}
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
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
