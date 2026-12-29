import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ContactChannelActions } from "@/components/contact/contact-channel-actions";
import type { ContactService } from "@/data/contact-services";
import { cn } from "@/lib/cn";
import { getContactPurpose } from "@/lib/contact";

type ContactServiceCardProps = {
  service: ContactService;
};

export function ContactServiceCard({ service }: ContactServiceCardProps) {
  const { purpose, title, description, icon: Icon, relatedLink } = service;

  if (getContactPurpose(purpose).status === "closed") {
    return null;
  }

  return (
    <article
      aria-labelledby={`contact-service-${purpose}-title`}
      className={cn(
        "grid min-w-0 grid-rows-subgrid gap-y-3 sm:gap-y-4",
        "row-span-5 rounded-card border border-moss/20 bg-surface",
        "p-5 text-center sm:p-8 lg:p-6 xl:p-8",
      )}
    >
      <div className="mx-auto flex size-14 items-center justify-center self-start rounded-full bg-sage sm:size-16">
        <Icon
          size={32}
          strokeWidth={1.5}
          aria-hidden="true"
          className="size-7 text-forest sm:size-8"
        />
      </div>

      <h3
        id={`contact-service-${purpose}-title`}
        data-back-to-top-avoid
        className="self-start text-h4 text-balance text-forest"
      >
        {title}
      </h3>

      <p
        data-back-to-top-avoid
        className="self-start text-body leading-relaxed text-pretty text-muted"
      >
        {description}
      </p>

      <ContactChannelActions purpose={purpose} title={title} />

      <div className="border-t border-moss/20 pt-4">
        <Link
          href={relatedLink.href}
          data-back-to-top-avoid
          className={cn(
            "inline-flex min-h-11 items-center justify-center gap-2",
            "font-semibold text-forest underline-offset-4",
            "transition-colors duration-200",
            "hover:text-saddle-dark hover:underline",
            "focus-visible:outline-forest",
          )}
        >
          {relatedLink.label}

          <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
        </Link>
      </div>
    </article>
  );
}
