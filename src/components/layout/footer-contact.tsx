import { ArrowRight, ArrowUpRight, Clock3, Mail, MapPin, MessageCircle } from "lucide-react";
import Link from "next/link";

import { BusinessHours } from "@/components/shared/business-hours";
import { routes } from "@/config/routes";
import { socialNetworks } from "@/data/contact";
import {
  getContactChannels,
  getContactPurpose,
  getContactUnavailableLabel,
  hasContactChannels,
} from "@/lib/contact";
import { contactInformation } from "@/lib/contact-information";
import { getContactLinks } from "@/lib/contact-links";

import type { FormattedBusinessHoursSchedule } from "@/types/contact";

const footerContactLinkStyles =
  "inline-flex min-h-11 max-w-full items-center gap-3 text-base text-sage transition-colors duration-200 ease-foster hover:text-golden hover:underline hover:underline-offset-4 focus-visible:outline-ivory";

const footerBusinessHoursLinkStyles =
  "inline-flex min-h-11 max-w-full items-center gap-2 text-small font-medium text-golden transition-colors duration-200 ease-foster hover:text-ivory hover:underline hover:underline-offset-4 focus-visible:outline-ivory";

const FOOTER_MAX_BUSINESS_HOURS_ENTRIES = 3;

const FOOTER_MAX_PERIODS_PER_ENTRY = 2;

const FOOTER_CONTACT_SUMMARY_THRESHOLD = 4;

export function getFooterContactData() {
  const purpose = getContactPurpose("general");

  const channels = getContactChannels("general");

  const contactLinks = getContactLinks(channels);

  const location = contactInformation.location;

  const hasDirectContact = hasContactChannels(channels);

  const hasContact = hasDirectContact || Boolean(location);

  const visibleSocialNetworks = socialNetworks.filter(
    ({ href }) => href !== contactLinks.instagram,
  );

  const hasSocialNetworks = visibleSocialNetworks.length > 0;

  const contactItemCount =
    Object.values(contactLinks).filter(Boolean).length +
    Number(Boolean(location)) +
    visibleSocialNetworks.length;

  const businessHours = getFooterBusinessHours(contactItemCount);

  if (!hasContact && !hasSocialNetworks && !businessHours) {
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
    businessHours,
    hasContact,
    visibleSocialNetworks,
    hasSocialNetworks,
  } as const;
}

type FooterBusinessHours =
  | {
      mode: "compact" | "summary";
      schedule: FormattedBusinessHoursSchedule;
    }
  | {
      mode: "link";
    };

function getFooterBusinessHours(contactItemCount: number): FooterBusinessHours | null {
  const { businessHours } = contactInformation;

  if (businessHours.status !== "available") {
    return null;
  }

  const { schedule, maxPeriodsPerEntry } = businessHours;

  const exceedsEntryLimit = schedule.entries.length > FOOTER_MAX_BUSINESS_HOURS_ENTRIES;

  const exceedsPeriodLimit = maxPeriodsPerEntry > FOOTER_MAX_PERIODS_PER_ENTRY;

  if (exceedsEntryLimit || exceedsPeriodLimit) {
    return {
      mode: "link",
    };
  }

  const shouldSummarize =
    contactItemCount >= FOOTER_CONTACT_SUMMARY_THRESHOLD && schedule.entries.length > 1;

  if (!shouldSummarize) {
    return {
      mode: "compact",
      schedule,
    };
  }

  const regularEntries = schedule.entries.filter((entry) => entry.status === "regular");

  if (regularEntries.length !== 1) {
    return {
      mode: "link",
    };
  }

  return {
    mode: "summary",
    schedule: {
      ...schedule,
      entries: regularEntries,
    },
  };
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

  const {
    channels,
    contactLinks,
    location,
    businessHours,
    hasContact,
    visibleSocialNetworks,
    hasSocialNetworks,
  } = data;

  return (
    <div className="space-y-5">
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

      {businessHours && (
        <div className="min-w-0">
          {businessHours.mode === "link" ? (
            <Link
              href={routes.contactInformation}
              data-back-to-top-avoid
              className={footerContactLinkStyles}
            >
              <Clock3 size={20} aria-hidden="true" className="shrink-0 text-golden" />

              <span className="min-w-0 wrap-anywhere">Consultar horários de atendimento</span>
            </Link>
          ) : (
            <div className="flex min-w-0 items-start gap-3">
              <Clock3 size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-golden" />

              <div className="min-w-0">
                <span className="sr-only">
                  {businessHours.mode === "summary"
                    ? "Horário regular de atendimento"
                    : "Horários de atendimento"}
                </span>

                <BusinessHours schedule={businessHours.schedule} variant="compact" />

                {businessHours.mode === "summary" && (
                  <Link
                    href={routes.contactInformation}
                    data-back-to-top-avoid
                    className={footerBusinessHoursLinkStyles}
                  >
                    <span className="min-w-0 wrap-anywhere">Ver horários completos</span>

                    <ArrowRight size={16} aria-hidden="true" className="shrink-0" />
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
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
