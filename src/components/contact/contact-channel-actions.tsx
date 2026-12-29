import { ArrowUpRight, Clock3, Mail, MessageCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import {
  getContactChannels,
  getContactPurpose,
  getContactUnavailableLabel,
  hasContactChannels,
} from "@/lib/contact";
import { getContactLinks } from "@/lib/contact-links";
import { getContactMessage } from "@/lib/contact-messages";
import type { ContactPurpose } from "@/types/contact";

type ContactChannelActionsProps = {
  purpose: Exclude<ContactPurpose, "return">;
  title: string;
  variant?: "card" | "accordion";
};

export function ContactChannelActions({
  purpose,
  title,
  variant = "card",
}: ContactChannelActionsProps) {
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

  const isCard = variant === "card";

  const buttonClassName = cn("w-full max-[360px]:px-3", !isCard && "sm:w-auto");

  return (
    <div
      className={cn(
        "flex w-full min-w-0 flex-col gap-3",
        isCard ? "items-center" : "items-start",
        isCard && (hasChannels ? "self-start" : "self-center"),
      )}
    >
      {hasChannels ? (
        <>
          <div
            className={cn(
              "flex w-full min-w-0 flex-col gap-3",
              !isCard && "sm:flex-row sm:flex-wrap",
            )}
          >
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
                  buttonClassName,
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
                  buttonClassName,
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
                  buttonClassName,
                )}
              >
                <ArrowUpRight size={20} aria-hidden="true" />
                Instagram
                <span className="sr-only">{` — ${title} (abre em nova aba)`}</span>
              </a>
            )}
          </div>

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
  );
}
