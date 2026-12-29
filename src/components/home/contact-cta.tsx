import { ArrowUpRight, Clock3, Mail, MessageCircle, MessageCircleHeart } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";
import {
  getContactChannels,
  getContactPurpose,
  getContactUnavailableLabel,
  hasContactChannels,
} from "@/lib/contact";
import { getContactLinks } from "@/lib/contact-links";
import { getContactMessage } from "@/lib/contact-messages";

const contactQuestion =
  "Quer conhecer nossos pastores, adotar um amigo ou saber mais sobre as iniciativas do Foster?";

export function ContactCTA() {
  const purpose = getContactPurpose("general");

  if (purpose.status === "closed") {
    return null;
  }

  const channels = getContactChannels("general");

  const contactMessage = getContactMessage("general");

  const contactLinks = getContactLinks(channels, contactMessage);

  const hasDirectContact = hasContactChannels(channels);

  const unavailableLabel = hasDirectContact ? null : getContactUnavailableLabel(purpose);

  const description = hasDirectContact
    ? `${contactQuestion} Estamos aqui para conversar com você.`
    : contactQuestion;

  return (
    <section id="contato" aria-labelledby="contact-title" className="bg-background py-section">
      <Container className="flex flex-col items-center text-center">
        <div className="mb-6 flex size-20 items-center justify-center rounded-full bg-sage">
          <MessageCircleHeart
            size={40}
            strokeWidth={1.5}
            aria-hidden="true"
            className="text-forest"
          />
        </div>

        <SectionHeading
          headingId="contact-title"
          eyebrow="Fale conosco"
          title="Toda amizade começa com uma conversa."
          description={description}
          align="center"
        />

        <div className="mt-8 flex w-full justify-center">
          {hasDirectContact ? (
            <div className="flex w-full flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
              {contactLinks.whatsapp && (
                <a
                  href={contactLinks.whatsapp}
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
                  Conversar pelo WhatsApp
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              )}

              {contactLinks.email && (
                <a
                  href={contactLinks.email}
                  data-back-to-top-avoid
                  className={cn(
                    buttonVariants({
                      variant: contactLinks.whatsapp ? "secondary" : "primary",
                      size: "md",
                    }),
                    "w-full sm:w-auto",
                  )}
                >
                  <Mail size={20} aria-hidden="true" />
                  Enviar e-mail
                </a>
              )}

              {contactLinks.instagram && (
                <a
                  href={contactLinks.instagram}
                  data-back-to-top-avoid
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({
                      variant:
                        contactLinks.whatsapp || contactLinks.email ? "secondary" : "primary",
                      size: "md",
                    }),
                    "w-full sm:w-auto",
                  )}
                >
                  <ArrowUpRight size={20} aria-hidden="true" />
                  Acessar o Instagram
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4">
              {unavailableLabel && (
                <Badge variant="default" size="md" icon={Clock3}>
                  {unavailableLabel}
                </Badge>
              )}

              {purpose.status === "unavailable" && (
                <p data-back-to-top-avoid className="max-w-reading text-pretty text-muted">
                  {purpose.reason}
                </p>
              )}
            </div>
          )}
        </div>

        {contactLinks.instagram && (
          <p
            data-back-to-top-avoid
            className="mt-4 max-w-reading text-small text-pretty text-muted"
          >
            {contactMessage.instagramGuidance}
          </p>
        )}
      </Container>
    </section>
  );
}
