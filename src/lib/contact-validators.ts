import { parsePhoneNumberFromString } from "libphonenumber-js/max";

import type { ContactChannel } from "@/types/contact";

const plainPhonePattern = /^\+?\d+(?:[ .-]\d+)*$/;

const phoneWithAreaCodePattern = /^(?:\+?\d{1,3}[ .-]?)?\(\d+\)[ .-]?\d+(?:[ .-]\d+)*$/;

export function normalizeWhatsAppNumber(value: string): string | null {
  if (/[\r\n\t]/.test(value)) {
    return null;
  }

  const trimmed = value.trim().replace(/[ \u00A0\u202F]+/g, " ");

  const hasValidFormat = plainPhonePattern.test(trimmed) || phoneWithAreaCodePattern.test(trimmed);

  if (!hasValidFormat) {
    return null;
  }

  const digits = trimmed.replace(/\D/g, "");

  const hasBrazilianCountryCode =
    digits.startsWith("55") && (digits.length === 12 || digits.length === 13);

  const normalized = !trimmed.startsWith("+") && hasBrazilianCountryCode ? `+${digits}` : trimmed;

  const phone = parsePhoneNumberFromString(normalized, {
    defaultCountry: "BR",
    extract: false,
  });

  if (!phone?.isValid() || phone.ext) {
    return null;
  }

  return phone.number.slice(1);
}

export function normalizeEmail(value: string): string | null {
  if (/[\r\n]/.test(value)) {
    return null;
  }

  const trimmed = value.trim();

  if (!trimmed || trimmed.length > 254) {
    return null;
  }

  const parts = trimmed.split("@");

  if (parts.length !== 2) {
    return null;
  }

  const [localPart, rawDomain] = parts;

  if (!localPart || localPart.length > 64 || !rawDomain) {
    return null;
  }

  if (!/^[a-zA-Z0-9._+-]+$/.test(localPart)) {
    return null;
  }

  if (localPart.startsWith(".") || localPart.endsWith(".") || localPart.includes("..")) {
    return null;
  }

  const domain = rawDomain.toLowerCase();

  const labels = domain.split(".");

  if (labels.length < 2) {
    return null;
  }

  const hasValidDomain = labels.every((label) =>
    /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label),
  );

  if (!hasValidDomain) {
    return null;
  }

  const topLevelDomain = labels[labels.length - 1];

  if (!/^[a-z]{2,63}$/.test(topLevelDomain)) {
    return null;
  }

  return `${localPart}@${domain}`;
}

export function normalizeInstagramUsername(value: string): string | null {
  const trimmed = value.trim();

  if (!trimmed) {
    return null;
  }

  const username = trimmed.replace(/^@/, "").toLowerCase();

  if (!/^[a-z0-9._]{1,30}$/.test(username)) {
    return null;
  }

  if (username.startsWith(".") || username.endsWith(".") || username.includes("..")) {
    return null;
  }

  return username;
}

type ContactNormalizer = (value: string) => string | null;

const contactNormalizers = {
  whatsapp: normalizeWhatsAppNumber,
  email: normalizeEmail,
  instagram: normalizeInstagramUsername,
} satisfies Record<ContactChannel, ContactNormalizer>;

export function normalizeContactValue(channel: ContactChannel, value: string): string | null {
  return contactNormalizers[channel](value);
}
