import { contactPurposes } from "@/data/contact-purposes";
import { INDIVIDUAL_BUSINESS_HOURS_PURPOSES } from "@/types/contact";

import type {
  BusinessDay,
  BusinessHoursEntry,
  BusinessHoursResolutionOptions,
  BusinessHoursSchedule,
  BusinessPeriod,
  ContactPurpose,
  ContactPurposes,
  FormattedBusinessHoursEntry,
  FormattedBusinessHoursSchedule,
  IndividualBusinessHoursPurpose,
} from "@/types/contact";
type Weekday = Exclude<BusinessDay, "holiday">;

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

const BUSINESS_LIST_FORMATTER = new Intl.ListFormat("pt-BR", {
  style: "long",
  type: "conjunction",
});

const DAY_NAMES = {
  monday: ["segunda-feira", "segundas-feiras"],
  tuesday: ["terça-feira", "terças-feiras"],
  wednesday: ["quarta-feira", "quartas-feiras"],
  thursday: ["quinta-feira", "quintas-feiras"],
  friday: ["sexta-feira", "sextas-feiras"],
  saturday: ["sábado", "sábados"],
  sunday: ["domingo", "domingos"],
} as const satisfies Record<Weekday, readonly [string, string]>;

const BRASILIA_TIME_ZONE_LABEL = "Horário de Brasília";

const TIME_ZONE_LABELS = new Map<string, string>([
  // Horário Universal Coordenado
  ["utc", "Horário Universal Coordenado"],
  ["etc/utc", "Horário Universal Coordenado"],

  // Brasil — Horário de Brasília
  ["america/sao_paulo", BRASILIA_TIME_ZONE_LABEL],
  ["america/araguaina", BRASILIA_TIME_ZONE_LABEL],
  ["america/bahia", BRASILIA_TIME_ZONE_LABEL],
  ["america/belem", BRASILIA_TIME_ZONE_LABEL],
  ["america/fortaleza", BRASILIA_TIME_ZONE_LABEL],
  ["america/maceio", BRASILIA_TIME_ZONE_LABEL],
  ["america/recife", BRASILIA_TIME_ZONE_LABEL],
  ["america/santarem", BRASILIA_TIME_ZONE_LABEL],

  // Brasil — Demais regiões
  ["america/manaus", "Horário de Manaus"],
  ["america/boa_vista", "Horário de Boa Vista"],
  ["america/campo_grande", "Horário de Campo Grande"],
  ["america/cuiaba", "Horário de Cuiabá"],
  ["america/porto_velho", "Horário de Porto Velho"],
  ["america/rio_branco", "Horário do Acre"],
  ["america/eirunepe", "Horário de Eirunepé"],
  ["america/noronha", "Horário de Fernando de Noronha"],

  // Internacional
  ["europe/lisbon", "Horário de Lisboa"],
  ["europe/london", "Horário de Londres"],
  ["europe/paris", "Horário de Paris"],
  ["europe/madrid", "Horário de Madri"],
  ["europe/berlin", "Horário de Berlim"],
  ["europe/rome", "Horário de Roma"],
  ["america/new_york", "Horário de Nova York"],
  ["america/los_angeles", "Horário de Los Angeles"],
  ["america/buenos_aires", "Horário de Buenos Aires"],
  ["america/argentina/buenos_aires", "Horário de Buenos Aires"],
  ["america/mexico_city", "Horário da Cidade do México"],
  ["asia/tokyo", "Horário de Tóquio"],
  ["asia/seoul", "Horário de Seul"],
  ["asia/shanghai", "Horário de Xangai"],
]);

const TIME_ZONE_ALIASES = new Map<string, string>([
  ["brazil/east", "America/Sao_Paulo"],
  ["brazil/west", "America/Manaus"],
  ["brazil/acre", "America/Rio_Branco"],
  ["brazil/denoronha", "America/Noronha"],
  ["america/porto_acre", "America/Rio_Branco"],
  ["us/eastern", "America/New_York"],
  ["us/central", "America/Chicago"],
  ["us/mountain", "America/Denver"],
  ["us/pacific", "America/Los_Angeles"],
]);

const BUSINESS_HOURS_STATUS_LABELS = {
  appointment: "Mediante agendamento",
  closed: "Sem expediente",
} as const satisfies Record<Exclude<BusinessHoursEntry["status"], "regular">, string>;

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

function resolveBusinessTimeZone(value: string): string | null {
  if (typeof value !== "string" || value.length === 0 || value !== value.trim()) {
    return null;
  }

  if (value === "UTC" || value === "Etc/UTC") {
    return "UTC";
  }

  if (!TIME_ZONE_PATTERN.test(value) || /^(?:etc|systemv)\//i.test(value)) {
    return null;
  }

  try {
    const formatter = new Intl.DateTimeFormat("pt-BR", {
      timeZone: value,
    });

    return TIME_ZONE_ALIASES.get(value.toLowerCase()) ?? formatter.resolvedOptions().timeZone;
  } catch (error) {
    if (error instanceof RangeError) {
      return null;
    }

    throw error;
  }
}

export function isValidTimeZone(value: string): boolean {
  return resolveBusinessTimeZone(value) !== null;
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

export function formatBusinessTime(value: string): string | null {
  if (typeof value !== "string" || !isValidBusinessTime(value)) {
    return null;
  }

  const [hours, minutes] = value.split(":");

  return minutes === "00" ? `${hours}h` : `${hours}h${minutes}`;
}

export function formatBusinessPeriod(period: BusinessPeriod): string | null {
  if (
    !period ||
    typeof period.opensAt !== "string" ||
    typeof period.closesAt !== "string" ||
    !isValidBusinessPeriod(period)
  ) {
    return null;
  }

  const opensAt = formatBusinessTime(period.opensAt);
  const closesAt = formatBusinessTime(period.closesAt);

  if (!opensAt || !closesAt) {
    return null;
  }

  return `${opensAt} às ${closesAt}`;
}

export function formatBusinessPeriods(periods: readonly BusinessPeriod[]): string | null {
  if (!Array.isArray(periods) || periods.length === 0) {
    return null;
  }

  const formattedPeriods: {
    opensAt: string;
    label: string;
  }[] = [];

  for (const period of periods) {
    const label = formatBusinessPeriod(period);

    if (!label) {
      return null;
    }

    formattedPeriods.push({
      opensAt: period.opensAt,
      label,
    });
  }

  if (hasOverlappingPeriods(periods)) {
    return null;
  }

  formattedPeriods.sort((first, second) => first.opensAt.localeCompare(second.opensAt));

  return BUSINESS_LIST_FORMATTER.format(formattedPeriods.map(({ label }) => label));
}

function groupWeekdays(days: readonly BusinessDay[]): Weekday[][] {
  const groups: Weekday[][] = [];

  let current: Weekday[] = [];

  for (const day of BUSINESS_DAYS) {
    if (day === "holiday") {
      continue;
    }

    if (!days.includes(day)) {
      current = [];
      continue;
    }

    if (current.length === 0) {
      groups.push(current);
    }

    current.push(day);
  }

  return groups;
}

function formatDayGroup(group: Weekday[]): string[] {
  if (group.length < 3) {
    return group.map((day) => DAY_NAMES[day][1]);
  }

  const first = DAY_NAMES[group[0]][0];

  const last = DAY_NAMES[group[group.length - 1]][0];

  const start = last.endsWith("-feira") ? first.replace(/-feira$/, "") : first;

  return [`${start} a ${last}`];
}

export function formatBusinessDays(days: readonly BusinessDay[]): string | null {
  if (!hasValidBusinessDays(days)) {
    return null;
  }

  const hasHoliday = days.includes("holiday");

  const groups = groupWeekdays(days);

  if (groups[0]?.length === 7) {
    return hasHoliday ? "Todos os dias, incluindo feriados" : "Todos os dias da semana";
  }

  if (days.length === 1 && !hasHoliday) {
    const name = DAY_NAMES[groups[0][0]][0];

    return name.charAt(0).toUpperCase() + name.slice(1);
  }

  const labels = groups.flatMap(formatDayGroup);

  if (hasHoliday) {
    labels.push("feriados");
  }

  const parts = labels.map((label, index) =>
    labels[index + 1]?.endsWith("-feiras") ? label.replace(/-feiras$/, "") : label,
  );

  const text = BUSINESS_LIST_FORMATTER.format(parts);

  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function formatBusinessTimeZone(value: string): string | null {
  const timeZone = resolveBusinessTimeZone(value);

  if (timeZone === null) {
    return null;
  }

  const label = TIME_ZONE_LABELS.get(timeZone.toLowerCase());

  if (label !== undefined) {
    return label;
  }

  const location = timeZone.split("/").at(-1)?.replaceAll("_", " ");

  return location ? `Horário de ${location}` : null;
}

export function formatBusinessHoursEntry(
  entry: BusinessHoursEntry,
): FormattedBusinessHoursEntry | null {
  if (!entry || typeof entry !== "object" || !isValidBusinessHoursEntry(entry)) {
    return null;
  }

  const days = formatBusinessDays(entry.days);

  if (!days) {
    return null;
  }

  const hours =
    entry.status === "regular"
      ? formatBusinessPeriods(entry.periods)
      : BUSINESS_HOURS_STATUS_LABELS[entry.status];

  if (!hours) {
    return null;
  }

  return {
    status: entry.status,
    days,
    hours,
  };
}

function getBusinessHoursEntryOrder(entry: BusinessHoursEntry): number {
  return BUSINESS_DAYS.findIndex((day) => entry.days.includes(day));
}

export function formatBusinessHoursSchedule(
  schedule: BusinessHoursSchedule,
): FormattedBusinessHoursSchedule | null {
  if (!isValidBusinessHoursSchedule(schedule)) {
    return null;
  }

  const timeZone = formatBusinessTimeZone(schedule.timeZone);

  if (!timeZone) {
    return null;
  }

  const sortedEntries = [...schedule.entries].sort(
    (first, second) => getBusinessHoursEntryOrder(first) - getBusinessHoursEntryOrder(second),
  );

  const entries: FormattedBusinessHoursEntry[] = [];

  for (const entry of sortedEntries) {
    const formattedEntry = formatBusinessHoursEntry(entry);

    if (!formattedEntry) {
      return null;
    }

    entries.push(formattedEntry);
  }

  return {
    timeZone,
    entries,
  };
}

function isIndividualBusinessHoursPurpose(
  purpose: ContactPurpose,
): purpose is IndividualBusinessHoursPurpose {
  return INDIVIDUAL_BUSINESS_HOURS_PURPOSES.some((allowedPurpose) => allowedPurpose === purpose);
}

export function resolveBusinessHoursSchedule(
  institutional: BusinessHoursSchedule | null,
  specialized?: BusinessHoursSchedule,
  individual?: BusinessHoursSchedule,
): BusinessHoursSchedule | null {
  if (individual !== undefined) {
    return isValidBusinessHoursSchedule(individual) ? individual : null;
  }

  if (specialized !== undefined) {
    return isValidBusinessHoursSchedule(specialized) ? specialized : null;
  }

  if (!institutional || !isValidBusinessHoursSchedule(institutional)) {
    return null;
  }

  return institutional;
}

function hasRegularBusinessHours(schedule: BusinessHoursSchedule): boolean {
  return schedule.entries.some((entry) => entry.status === "regular");
}

export function resolveReturnBusinessHoursSchedule(
  institutional: BusinessHoursSchedule | null,
  specialized?: BusinessHoursSchedule,
): BusinessHoursSchedule | null {
  if (
    specialized &&
    isValidBusinessHoursSchedule(specialized) &&
    hasRegularBusinessHours(specialized)
  ) {
    return specialized;
  }

  if (
    institutional &&
    isValidBusinessHoursSchedule(institutional) &&
    hasRegularBusinessHours(institutional)
  ) {
    return institutional;
  }

  return null;
}

export function getBusinessHours(
  options: BusinessHoursResolutionOptions,
  purposes: ContactPurposes = contactPurposes,
): BusinessHoursSchedule | null {
  const { purpose, institutional, specialized } = options;

  if (purposes[purpose].status !== "available") {
    return null;
  }

  const specializedSchedule = specialized?.[purpose];

  if (purpose === "return") {
    return resolveReturnBusinessHoursSchedule(institutional, specializedSchedule);
  }

  const individualSchedule = isIndividualBusinessHoursPurpose(purpose)
    ? options.individual
    : undefined;

  return resolveBusinessHoursSchedule(institutional, specializedSchedule, individualSchedule);
}
