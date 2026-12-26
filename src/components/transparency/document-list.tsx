import { Files } from "lucide-react";

import { DocumentDownloadItem } from "@/components/shared/document-download-item";
import { EmptyState } from "@/components/ui/empty-state";
import {
  documentCategories,
  transparencyDocuments,
  transparencyDocumentsEmptyState,
} from "@/data/transparency-documents";

export function DocumentList() {
  if (transparencyDocuments.length === 0) {
    return (
      <div data-back-to-top-avoid>
        <EmptyState
          icon={Files}
          title={transparencyDocumentsEmptyState.title}
          description={transparencyDocumentsEmptyState.description}
          className="bg-ivory py-8 md:py-8"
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
                <DocumentDownloadItem
                  key={id}
                  title={title}
                  description={description}
                  file={file}
                />
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
