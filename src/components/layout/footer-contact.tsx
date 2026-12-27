import { ArrowUpRight, Clock3, Mail, MapPin, MessageCircle } from "lucide-react";

import { contactConfig, socialNetworks } from "@/data/contact";
import {
  getContactChannels,
  getContactPurpose,
  getContactUnavailableLabel,
  hasContactChannels,
} from "@/lib/contact";
import { getContactLinks } from "@/lib/contact-links";

const footerContactLinkStyles =
  "inline-flex min-h-11 max-w-full items-center gap-3 text-base text-sage transition-colors duration-200 ease-foster hover:text-golden hover:underline hover:underline-offset-4 focus-visible:outline-ivory";

export function getFooterContactData() {
  const purpose = getContactPurpose("general");

  const channels = getContactChannels("general");

  const contactLinks = getContactLinks(channels);

  const location = contactConfig.location;

  const hasDirectContact = hasContactChannels(channels);

  const hasContact = hasDirectContact || Boolean(location);

  const visibleSocialNetworks = socialNetworks.filter(
    ({ href }) => href !== contactLinks.instagram,
  );

  const hasSocialNetworks = visibleSocialNetworks.length > 0;

  if (!hasContact && !hasSocialNetworks) {
    if (purpose.status === "closed") {
      return null;
    }

    return {
      state: "empty",
      message:
        purpose.status === "preparing"
          ? "Nossos canais oficiais de atendimento e redes sociais estão em preparação."
          : getContactUnavailableLabel(purpose),
    } as const;
  }

  return {
    state: "content",
    channels,
    contactLinks,
    location,
    hasContact,
    visibleSocialNetworks,
    hasSocialNetworks,
  } as const;
}

type FooterContactData = NonNullable<ReturnType<typeof getFooterContactData>>;

type FooterContactProps = {
  data: FooterContactData;
};

export function FooterContact({ data }: FooterContactProps) {
  if (data.state === "empty") {
    return (
      <div className="flex items-start gap-3">
        <Clock3 size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-golden" />

        <p data-back-to-top-avoid className="text-base text-sage">
          {data.message}
        </p>
      </div>
    );
  }

  const { channels, contactLinks, location, hasContact, visibleSocialNetworks, hasSocialNetworks } =
    data;

  return (
    <div className="space-y-6">
      {hasContact && (
        <address className="not-italic">
          <ul>
            {contactLinks.whatsapp && (
              <li>
                <a
                  href={contactLinks.whatsapp}
                  data-back-to-top-avoid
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
                <a
                  href={contactLinks.email}
                  data-back-to-top-avoid
                  className={footerContactLinkStyles}
                >
                  <Mail size={20} aria-hidden="true" className="shrink-0 text-golden" />

                  <span className="min-w-0 wrap-anywhere">{channels.email}</span>
                </a>
              </li>
            )}

            {contactLinks.instagram && (
              <li>
                <a
                  href={contactLinks.instagram}
                  data-back-to-top-avoid
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerContactLinkStyles}
                >
                  <ArrowUpRight size={20} aria-hidden="true" className="shrink-0 text-golden" />

                  <span className="min-w-0 wrap-anywhere">
                    Instagram
                    <span className="sr-only"> (abre em nova aba)</span>
                  </span>
                </a>
              </li>
            )}

            {location && (
              <li
                data-back-to-top-avoid
                className="flex min-h-11 items-center gap-3 text-base text-sage"
              >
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
            {visibleSocialNetworks.map(({ name, href }) => (
              <li key={href}>
                <a
                  href={href}
                  data-back-to-top-avoid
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
