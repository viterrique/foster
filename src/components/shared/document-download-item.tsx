import { Download, FileText } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export type DocumentDownloadItemProps = {
  title: string;
  description?: string;
  file: `/${string}.pdf`;
  downloadLabel?: string;
  headingAs?: "h3" | "h4";
};

export function DocumentDownloadItem({
  title,
  description,
  file,
  downloadLabel,
  headingAs: Heading = "h4",
}: DocumentDownloadItemProps) {
  return (
    <li
      data-back-to-top-avoid
      className={cn(
        "flex flex-col gap-5 py-6 first:pt-0 last:pb-0",
        "sm:flex-row sm:items-center sm:justify-between",
      )}
    >
      <div className="flex min-w-0 items-start gap-4">
        <FileText
          size={32}
          strokeWidth={1.5}
          aria-hidden="true"
          className="shrink-0 text-saddle-dark"
        />

        <div className="min-w-0">
          <Heading className="text-h4 text-balance text-forest">{title}</Heading>

          {description && <p className="mt-2 text-body text-pretty text-muted">{description}</p>}
        </div>
      </div>

      <a
        href={file}
        download
        aria-label={downloadLabel ?? `Baixar PDF — ${title}`}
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
}
