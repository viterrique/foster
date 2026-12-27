import { contactConfig } from "@/data/contact";
import { contactPurposes } from "@/data/contact-purposes";
import { getAvailableContactValue } from "@/lib/contact-channel";

import type {
  ContactChannelConfig,
  ContactChannels,
  ContactPurpose,
  ContactPurposeConfig,
  ContactPurposes,
  ResolvedContactChannels,
} from "@/types/contact";

export function getContactPurpose(
  purpose: ContactPurpose,
  purposes: ContactPurposes = contactPurposes,
): ContactPurposeConfig {
  return purposes[purpose];
}

export function resolveContactChannel(
  institutionalChannel: ContactChannelConfig,
  specializedChannel?: ContactChannelConfig,
): string | null {
  return (
    getAvailableContactValue(specializedChannel) ?? getAvailableContactValue(institutionalChannel)
  );
}

export function getContactChannels(
  purpose: ContactPurpose,
  purposes: ContactPurposes = contactPurposes,
  institutionalChannels: ContactChannels = contactConfig.channels,
): ResolvedContactChannels {
  const config = getContactPurpose(purpose, purposes);

  if (config.status !== "available") {
    return {
      whatsapp: null,
      email: null,
      instagram: null,
    };
  }

  return {
    whatsapp: resolveContactChannel(institutionalChannels.whatsapp, config.channels?.whatsapp),

    email: resolveContactChannel(institutionalChannels.email, config.channels?.email),

    instagram: resolveContactChannel(institutionalChannels.instagram, config.channels?.instagram),
  };
}

export function hasContactChannels(channels: ResolvedContactChannels): boolean {
  return Object.values(channels).some((value) => Boolean(value?.trim()));
}

export function isContactPurposeAvailable(
  purpose: ContactPurpose,
  purposes: ContactPurposes = contactPurposes,
  institutionalChannels: ContactChannels = contactConfig.channels,
): boolean {
  const channels = getContactChannels(purpose, purposes, institutionalChannels);

  return hasContactChannels(channels);
}

export function hasReturnContactIssue(
  purposes: ContactPurposes = contactPurposes,
  institutionalChannels: ContactChannels = contactConfig.channels,
): boolean {
  if (purposes.return.status !== "available") {
    return false;
  }

  return !isContactPurposeAvailable("return", purposes, institutionalChannels);
}

export function getContactUnavailableLabel(config: ContactPurposeConfig): string | null {
  switch (config.status) {
    case "preparing":
      return "Canais de atendimento em preparação";

    case "available":
    case "unavailable":
      return "Atendimento temporariamente indisponível";

    case "closed":
      return null;
  }
}
