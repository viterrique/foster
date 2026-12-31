export type ContactChannel = "whatsapp" | "email" | "instagram";

export type ContactPurpose =
  | "acquisition"
  | "adoption"
  | "followUp"
  | "return"
  | "guidance"
  | "rescue"
  | "visit"
  | "partnership"
  | "donation"
  | "careers"
  | "feedback"
  | "general";

export type PreparingContactChannel = {
  status: "preparing";
  value: null;
};

export type AvailableContactChannel = {
  status: "available";
  value: string;
};

export type UnavailableContactChannel = {
  status: "unavailable";
  value: string;
  reason?: string;
};

export type ClosedContactChannel = {
  status: "closed";
  value: null;
};

export type ContactChannelConfig =
  | PreparingContactChannel
  | AvailableContactChannel
  | UnavailableContactChannel
  | ClosedContactChannel;

export type ContactStatus = ContactChannelConfig["status"];

export type ContactChannels = Record<ContactChannel, ContactChannelConfig>;

export type SpecializedContactChannels = Partial<ContactChannels>;

export type ResolvedContactChannels = Record<ContactChannel, string | null>;

export type ContactLinks = Record<ContactChannel, string | null>;

export type ContactInfo = {
  channels: ContactChannels;
  location: string | null;
  businessHours: readonly ContactBusinessHours[] | null;
  serviceArea: string | null;
};

export type PreparingContactPurpose = {
  status: "preparing";
  channels?: never;
};

export type AvailableContactPurpose = {
  status: "available";
  channels?: SpecializedContactChannels;
};

export type UnavailableContactPurpose = {
  status: "unavailable";
  reason: string;
  channels?: SpecializedContactChannels;
};

export type ClosedContactPurpose = {
  status: "closed";
  channels?: never;
};

export type ContactPurposeConfig =
  | PreparingContactPurpose
  | AvailableContactPurpose
  | UnavailableContactPurpose
  | ClosedContactPurpose;

export type ReturnContactPurposeConfig = PreparingContactPurpose | AvailableContactPurpose;

export type ContactPurposes = Record<Exclude<ContactPurpose, "return">, ContactPurposeConfig> & {
  return: ReturnContactPurposeConfig;
};

export type SocialNetwork = {
  name: string;
  href: string;
};

export type ContactMessage = {
  subject: string;
  message: string;
  instagramGuidance: string;
};

export type ContactMessages = Record<ContactPurpose, ContactMessage>;

export type ContactBusinessHours = {
  days: string;
  hours: string;
};

export type BusinessDay =
  "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday" | "holiday";

export type BusinessPeriod = {
  opensAt: string;
  closesAt: string;
};

export type RegularBusinessHours = {
  status: "regular";
  days: readonly [BusinessDay, ...BusinessDay[]];
  periods: readonly [BusinessPeriod, ...BusinessPeriod[]];
};

export type AppointmentBusinessHours = {
  status: "appointment";
  days: readonly [BusinessDay, ...BusinessDay[]];
  periods?: never;
};

export type ClosedBusinessHours = {
  status: "closed";
  days: readonly [BusinessDay, ...BusinessDay[]];
  periods?: never;
};

export type BusinessHoursEntry =
  RegularBusinessHours | AppointmentBusinessHours | ClosedBusinessHours;

export type FormattedBusinessHoursEntry = {
  status: BusinessHoursEntry["status"];
  days: string;
  hours: string;
};

export type BusinessHoursSchedule = {
  timeZone: string;
  entries: readonly [BusinessHoursEntry, ...BusinessHoursEntry[]];
};

export type FormattedBusinessHoursSchedule = {
  timeZone: string;
  entries: readonly FormattedBusinessHoursEntry[];
};

export type SpecializedBusinessHours = Partial<Record<ContactPurpose, BusinessHoursSchedule>>;

export const INDIVIDUAL_BUSINESS_HOURS_PURPOSES = [
  "acquisition",
  "adoption",
  "followUp",
  "visit",
] as const satisfies readonly ContactPurpose[];

export type IndividualBusinessHoursPurpose = (typeof INDIVIDUAL_BUSINESS_HOURS_PURPOSES)[number];

export type BusinessHoursResolutionOptions = {
  institutional: BusinessHoursSchedule | null;
  specialized?: SpecializedBusinessHours;
} & (
  | {
      purpose: IndividualBusinessHoursPurpose;
      individual?: BusinessHoursSchedule;
    }
  | {
      purpose: Exclude<ContactPurpose, IndividualBusinessHoursPurpose>;
      individual?: never;
    }
);
