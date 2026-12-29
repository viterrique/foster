import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock3, Mail, MessageCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import type { ContactService } from "@/data/contact-services";
import { cn } from "@/lib/cn";
import {
  getContactChannels,
  getContactPurpose,
  getContactUnavailableLabel,
  hasContactChannels,
} from "@/lib/contact";
import { getContactLinks } from "@/lib/contact-links";
import { getContactMessage } from "@/lib/contact-messages";

type ContactServiceCardProps = {
  service: ContactService;
};

export function ContactServiceCard({ service }: ContactServiceCardProps) {
  const { purpose, title, description, icon: Icon, relatedLink } = service;

  const config = getContactPurpose(purpose);

  if (config.status === "closed") {
    return null;
  }

  const channels = getContactChannels(purpose);

  const contactMessage = getContactMessage(purpose);

  const links = getContactLinks(channels, contactMessage);

  const hasChannels = hasContactChannels(channels);

  const unavailableLabel = hasChannels ? null : getContactUnavailableLabel(config);

  const isInstagramPrimary = !(links.whatsapp || links.email);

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

      <div
        className={cn(
          "flex w-full min-w-0 flex-col items-center gap-3",
          hasChannels ? "self-start" : "self-center",
        )}
      >
        {hasChannels ? (
          <>
            {links.whatsapp && (
              <a
                href={links.whatsapp}
                data-back-to-top-avoid
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({
                    variant: "primary",
                    size: "md",
                  }),
                  "w-full max-[360px]:px-3",
                )}
              >
                <MessageCircle size={20} aria-hidden="true" />
                WhatsApp
                <span className="sr-only">{` — ${title} (abre em nova aba)`}</span>
              </a>
            )}

            {links.email && (
              <a
                href={links.email}
                data-back-to-top-avoid
                className={cn(
                  buttonVariants({
                    variant: links.whatsapp ? "secondary" : "primary",
                    size: "md",
                  }),
                  "w-full max-[360px]:px-3",
                )}
              >
                <Mail size={20} aria-hidden="true" />
                Enviar e-mail
                <span className="sr-only">{` — ${title}`}</span>
              </a>
            )}

            {links.instagram && (
              <a
                href={links.instagram}
                data-back-to-top-avoid
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({
                    variant: isInstagramPrimary ? "primary" : "secondary",
                    size: "md",
                  }),
                  "w-full max-[360px]:px-3",
                )}
              >
                <ArrowUpRight size={20} aria-hidden="true" />
                Instagram
                <span className="sr-only">{` — ${title} (abre em nova aba)`}</span>
              </a>
            )}

            {links.instagram && (
              <p data-back-to-top-avoid className="text-small text-pretty text-muted">
                {contactMessage.instagramGuidance}
              </p>
            )}
          </>
        ) : (
          <>
            {unavailableLabel && (
              <Badge data-back-to-top-avoid variant="default" size="md" icon={Clock3}>
                {unavailableLabel}
              </Badge>
            )}

            {config.status === "unavailable" && (
              <p data-back-to-top-avoid className="text-small text-pretty text-muted">
                {config.reason}
              </p>
            )}
          </>
        )}
      </div>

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
