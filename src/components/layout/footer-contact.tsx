import { ArrowUpRight, Clock3, Mail, MapPin, MessageCircle } from "lucide-react";

import { contactInfo, socialNetworks, contactLinks } from "@/data/contact";

const footerContactLinkStyles =
  "inline-flex min-h-11 max-w-full items-center gap-3 text-base text-sage transition-colors duration-200 ease-foster hover:text-golden hover:underline hover:underline-offset-4 focus-visible:outline-ivory";

export function FooterContact() {
  const { whatsapp, email, location } = contactInfo;

  const hasContact = Boolean(whatsapp || email || location);
  const hasSocialNetworks = socialNetworks.length > 0;

  if (!hasContact && !hasSocialNetworks) {
    return (
      <div className="flex items-start gap-3">
        <Clock3 size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-golden" />

        <p className="text-base text-sage">
          Nossos canais oficiais de atendimento e redes sociais estão em preparação.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {hasContact && (
        <address className="not-italic">
          <ul>
            {contactLinks.whatsapp && (
              <li>
                <a
                  href={contactLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerContactLinkStyles}
                >
                  <MessageCircle size={20} aria-hidden="true" className="shrink-0 text-golden" />

                  <span>
                    WhatsApp
                    <span className="sr-only"> (abre em nova aba)</span>
                  </span>
                </a>
              </li>
            )}

            {contactLinks.email && (
              <li>
                <a href={contactLinks.email} className={footerContactLinkStyles}>
                  <Mail size={20} aria-hidden="true" className="shrink-0 text-golden" />

                  <span className="min-w-0 wrap-anywhere">{email}</span>
                </a>
              </li>
            )}

            {location && (
              <li className="flex min-h-11 items-center gap-3 text-base text-sage">
                <MapPin size={20} aria-hidden="true" className="shrink-0 text-golden" />

                <span className="min-w-0 wrap-anywhere">{location}</span>
              </li>
            )}
          </ul>
        </address>
      )}

      {hasSocialNetworks && (
        <div>
          <h3 className="mb-2 font-body text-base font-semibold text-ivory">Redes sociais</h3>

          <ul>
            {socialNetworks.map(({ name, href }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerContactLinkStyles}
                >
                  <span className="min-w-0 wrap-anywhere">{name}</span>

                  <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 text-golden" />

                  <span className="sr-only">(abre em nova aba)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
