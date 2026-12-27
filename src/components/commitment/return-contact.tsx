import { ArrowUpRight, Clock3, Mail, MessageCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { commitmentSectionIds } from "@/config/routes";
import { returnContactConfig } from "@/data/contact";
import { cn } from "@/lib/cn";
import { returnContactData } from "@/lib/return-contact";

export function ReturnContact() {
  const data = returnContactData;

  return (
    <div
      id={commitmentSectionIds.returnContact}
      className="mt-8 flex w-full flex-col items-center border-t border-moss/25 pt-8 md:mt-10 md:pt-10"
    >
      {data.state === "available" ? (
        <>
          <p className="max-w-reading text-body font-medium text-balance text-forest">
            {returnContactConfig.invitation}
          </p>

          <p className="mt-3 max-w-reading text-body leading-relaxed text-pretty text-muted">
            {returnContactConfig.supportMessage}
          </p>

          <div className="mt-6 flex w-full flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
            {data.links.whatsapp && (
              <a
                href={data.links.whatsapp}
                data-back-to-top-avoid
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
                <span className="sr-only">
                  {" "}
                  para solicitar orientação sobre reacolhimento (abre em nova aba)
                </span>
              </a>
            )}

            {data.links.email && (
              <a
                href={data.links.email}
                data-back-to-top-avoid
                className={cn(
                  buttonVariants({
                    variant: data.links.whatsapp ? "secondary" : "primary",
                    size: "md",
                  }),
                  "w-full sm:w-auto",
                )}
              >
                <Mail size={20} aria-hidden="true" />
                Enviar e-mail
                <span className="sr-only"> para solicitar orientação sobre reacolhimento</span>
              </a>
            )}

            {data.links.instagram && (
              <a
                href={data.links.instagram}
                data-back-to-top-avoid
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({
                    variant: data.links.whatsapp || data.links.email ? "secondary" : "primary",
                    size: "md",
                  }),
                  "w-full sm:w-auto",
                )}
              >
                <ArrowUpRight size={20} aria-hidden="true" />
                Acessar o Instagram
                <span className="sr-only">
                  {" "}
                  para solicitar orientação sobre reacolhimento (abre em nova aba)
                </span>
              </a>
            )}
          </div>

          {data.links.instagram && (
            <p className="mt-4 max-w-reading text-small text-pretty text-muted">
              {returnContactConfig.instagramGuidance}
            </p>
          )}
        </>
      ) : (
        <>
          <p className="max-w-reading text-body leading-relaxed text-pretty text-muted">
            {data.message}
          </p>

          <div className="mt-5">
            <Badge className="bg-surface" variant="default" size="md" icon={Clock3}>
              {data.label}
            </Badge>
          </div>
        </>
      )}
    </div>
  );
}
