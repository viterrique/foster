import type { ContactChannelConfig } from "@/types/contact";

export function getAvailableContactValue(channel?: ContactChannelConfig): string | null {
  if (channel?.status !== "available") {
    return null;
  }

  return channel.value.trim() || null;
}
