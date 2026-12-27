import { normalizeContactValue } from "@/lib/contact-validators";

import type { ContactChannel, ContactChannelConfig } from "@/types/contact";

export function getAvailableContactValue(
  channel: ContactChannel,
  config?: ContactChannelConfig,
): string | null {
  if (config?.status !== "available") {
    return null;
  }

  return normalizeContactValue(channel, config.value);
}
