import type {
  BusinessDay,
  BusinessHoursEntry,
  BusinessHoursSchedule,
  BusinessPeriod,
} from "@/types/contact";

const BUSINESS_TIME_PATTERN = /^(?:[01]\d|2[0-3]):[0-5]\d$/;

const TIME_ZONE_PATTERN = /^[A-Za-z][A-Za-z0-9_+-]*(?:\/[A-Za-z0-9_+-]+)+$/;

export const BUSINESS_DAYS = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
  "holiday",
] as const satisfies readonly BusinessDay[];

export function isValidBusinessTime(value: string): boolean {
  return BUSINESS_TIME_PATTERN.test(value);
}

export function isValidBusinessPeriod(period: BusinessPeriod): boolean {
  const { opensAt, closesAt } = period;

  if (!isValidBusinessTime(opensAt) || !isValidBusinessTime(closesAt)) {
    return false;
  }

  return opensAt < closesAt;
}

export function hasOverlappingPeriods(periods: readonly BusinessPeriod[]): boolean {
  if (periods.length < 2) {
    return false;
  }

  const sortedPeriods = [...periods].sort((first, second) =>
    first.opensAt.localeCompare(second.opensAt),
  );

  return sortedPeriods.some((period, index) => {
    if (index === 0) {
      return false;
    }

    const previousPeriod = sortedPeriods[index - 1];

    return period.opensAt < previousPeriod.closesAt;
  });
}

export function isValidBusinessDay(value: string): value is BusinessDay {
  return BUSINESS_DAYS.some((day) => day === value);
}

export function hasValidBusinessDays(days: readonly BusinessDay[]): boolean {
  if (!Array.isArray(days) || days.length === 0) {
    return false;
  }

  for (const day of days) {
    if (!isValidBusinessDay(day)) {
      return false;
    }
  }

  return new Set(days).size === days.length;
}

export function isValidBusinessHoursEntry(entry: BusinessHoursEntry): boolean {
  if (!hasValidBusinessDays(entry.days)) {
    return false;
  }

  switch (entry.status) {
    case "regular": {
      if (!Array.isArray(entry.periods) || entry.periods.length === 0) {
        return false;
      }

      for (const period of entry.periods) {
        if (
          !period ||
          typeof period.opensAt !== "string" ||
          typeof period.closesAt !== "string" ||
          !isValidBusinessPeriod(period)
        ) {
          return false;
        }
      }

      return !hasOverlappingPeriods(entry.periods);
    }

    case "appointment":
    case "closed":
      return entry.periods === undefined;

    default:
      return false;
  }
}

export function isValidTimeZone(value: string): boolean {
  if (typeof value !== "string" || value.length === 0 || value !== value.trim()) {
    return false;
  }

  if (value === "UTC" || value === "Etc/UTC") {
    return true;
  }

  if (!TIME_ZONE_PATTERN.test(value) || /^(?:etc|systemv)\//i.test(value)) {
    return false;
  }

  try {
    new Intl.DateTimeFormat("pt-BR", {
      timeZone: value,
    });

    return true;
  } catch (error) {
    if (error instanceof RangeError) {
      return false;
    }

    throw error;
  }
}

export function isValidBusinessHoursSchedule(schedule: BusinessHoursSchedule): boolean {
  if (!schedule || typeof schedule !== "object") {
    return false;
  }

  if (!isValidTimeZone(schedule.timeZone)) {
    return false;
  }

  if (!Array.isArray(schedule.entries) || schedule.entries.length === 0) {
    return false;
  }

  const scheduledDays = new Set<BusinessDay>();

  for (const entry of schedule.entries) {
    if (!entry || typeof entry !== "object" || !isValidBusinessHoursEntry(entry)) {
      return false;
    }

    for (const day of entry.days) {
      if (scheduledDays.has(day)) {
        return false;
      }

      scheduledDays.add(day);
    }
  }

  return true;
}
