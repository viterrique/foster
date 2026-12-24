import { Clock3, Mail, MessageCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { hasReturnContact, returnContactConfig } from "@/data/contact";
import { commitmentSectionIds } from "@/config/routes";
import { cn } from "@/lib/cn";
import { getReturnEmailUrl, getReturnWhatsAppUrl } from "@/lib/return-contact";

export function ReturnContact() {
  const whatsappUrl = getReturnWhatsAppUrl();
  const emailUrl = getReturnEmailUrl();

  return (
    <div
      id={commitmentSectionIds.returnContact}
      className="mt-8 flex w-full flex-col items-center border-t border-moss/25 pt-8 md:mt-10 md:pt-10"
    >
      {hasReturnContact ? (
        <>
          <p className="max-w-reading text-body font-medium text-balance text-forest">
            {returnContactConfig.invitation}
          </p>

          <div className="mt-6 flex w-full flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({
                    variant: "primary",
                    size: "md",
                  }),
                  "w-full sm:w-auto",
                )}
              >
                <MessageCircle size={20} aria-hidden="true" />
                Abrir WhatsApp
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            )}

            {emailUrl && (
              <a
                href={emailUrl}
                className={cn(
                  buttonVariants({
                    variant: whatsappUrl ? "secondary" : "primary",
                    size: "md",
                  }),
                  "w-full sm:w-auto",
                )}
              >
                <Mail size={20} aria-hidden="true" />
                Enviar e-mail
              </a>
            )}
          </div>
        </>
      ) : (
        <>
          <p className="max-w-reading text-body leading-relaxed text-pretty text-muted">
            {returnContactConfig.unavailableMessage}
          </p>

          <div className="mt-5">
            <Badge className="bg-surface" variant="default" size="md" icon={Clock3}>
              {returnContactConfig.unavailableLabel}
            </Badge>
          </div>
        </>
      )}
    </div>
  );
}
