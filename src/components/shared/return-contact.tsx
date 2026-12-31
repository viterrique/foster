import { ArrowUpRight, Clock3, Mail, MessageCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { BusinessHours } from "@/components/shared/business-hours";
import { returnContactConfig } from "@/data/contact";
import { cn } from "@/lib/cn";
import { returnContactData } from "@/lib/return-contact";

type ReturnContactProps = {
  id?: string;
  className?: string;
};

export function ReturnContact({ id, className }: ReturnContactProps) {
  const data = returnContactData;

  return (
    <div
      id={id}
      className={cn(
        "mt-8 flex w-full flex-col items-center",
        "border-t border-moss/25 pt-8",
        "md:mt-10 md:pt-10",
        className,
      )}
    >
      {data.state === "available" ? (
        <>
          <p
            data-back-to-top-avoid
            className="max-w-reading text-body font-medium text-balance text-forest"
          >
            {returnContactConfig.invitation}
          </p>

          <p
            data-back-to-top-avoid
            className="mt-3 max-w-reading text-body leading-relaxed text-pretty text-muted"
          >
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
            <p
              data-back-to-top-avoid
              className="mt-4 max-w-reading text-small text-pretty text-muted"
            >
              {data.instagramGuidance}
            </p>
          )}

          <div className="mt-6 w-full max-w-reading text-center">
            <p data-back-to-top-avoid className="text-body font-medium text-balance text-forest">
              {returnContactConfig.priorityTitle}
            </p>

            <p data-back-to-top-avoid className="mt-2 text-small text-balance text-muted">
              {returnContactConfig.priorityMessage}
            </p>
          </div>
          
          {data.businessHours && (
            <div className="mt-5 w-full max-w-reading text-center">
              <p
                data-back-to-top-avoid
                className="flex items-center justify-center gap-2 text-small font-medium text-forest"
              >
                <Clock3
                  size={18}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="shrink-0 text-moss"
                />

                {returnContactConfig.businessHoursTitle}
              </p>

              <BusinessHours schedule={data.businessHours} variant="inline" className="mt-2" />
            </div>
          )}
        </>
      ) : (
        <>
          <p
            data-back-to-top-avoid
            className="max-w-reading text-body leading-relaxed text-pretty text-muted"
          >
            {data.message}
          </p>

          <div className="mt-5">
            <Badge
              data-back-to-top-avoid
              className="bg-surface"
              variant="default"
              size="md"
              icon={Clock3}
            >
              {data.label}
            </Badge>
          </div>
        </>
      )}
    </div>
  );
}
