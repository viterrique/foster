import type { ContactPurposes } from "@/types/contact";

export const contactPurposes: ContactPurposes = {
  acquisition: {
    status: "preparing",
  },

  adoption: {
    status: "preparing",
  },

  followUp: {
    status: "preparing",
  },

  return: {
    status: "preparing",
  },

  guidance: {
    status: "preparing",
  },

  rescue: {
    status: "preparing",
  },

  visit: {
    status: "preparing",
  },

  partnership: {
    status: "preparing",
  },

  donation: {
    status: "preparing",
  },

  careers: {
    status: "preparing",
  },

  feedback: {
    status: "preparing",
  },

  general: {
    status: "preparing",
  },
} as const satisfies ContactPurposes;
