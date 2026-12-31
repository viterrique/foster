import { cn } from "@/lib/cn";

import type { FormattedBusinessHoursSchedule } from "@/types/contact";

type BusinessHoursVariant = "default" | "compact" | "inline";

type BusinessHoursProps = {
  schedule: FormattedBusinessHoursSchedule;
  variant?: BusinessHoursVariant;
  className?: string;
};

type BusinessHoursStyles = {
  list: string;
  days: string;
  hours: string;
  timeZone: string;
};

const BUSINESS_HOURS_STYLES = {
  default: {
    list: "space-y-3",
    days: "text-body font-medium text-forest",
    hours: "text-body text-muted",
    timeZone: "mt-4 text-small text-muted",
  },

  compact: {
    list: "space-y-2",
    days: "text-small font-medium text-ivory",
    hours: "text-small text-sage",
    timeZone: "mt-3 text-small text-sage",
  },

  inline: {
    list: "space-y-1",
    days: "inline text-small font-medium text-forest",
    hours: "inline text-small text-muted",
    timeZone: "mt-2 text-small text-muted",
  },
} as const satisfies Record<BusinessHoursVariant, BusinessHoursStyles>;

export function BusinessHours({ schedule, variant = "default", className }: BusinessHoursProps) {
  const styles = BUSINESS_HOURS_STYLES[variant];

  const isInline = variant === "inline";

  if (schedule.entries.length === 0) {
    return null;
  }

  return (
    <div className={cn("min-w-0 wrap-anywhere", className)}>
      <dl className={styles.list}>
        {schedule.entries.map(({ days, hours }) => (
          <div key={days} data-back-to-top-avoid>
            <dt className={styles.days}>{days}</dt>

            <dd className={styles.hours}>
              {isInline && <span aria-hidden="true"> — </span>}

              {hours}
            </dd>
          </div>
        ))}
      </dl>

      <p data-back-to-top-avoid className={styles.timeZone}>
        {schedule.timeZone}
      </p>
    </div>
  );
}
