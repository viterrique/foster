import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/cn";

const sectionHeadingVariants = cva("flex flex-col gap-4", {
  variants: {
    align: {
      left: "items-start text-left",
      center: "items-center text-center",
    },
  },

  defaultVariants: {
    align: "left",
  },
});

const sectionHeadingTones = {
  default: {
    eyebrow: "text-saddle-dark",
    title: "text-heading",
    description: "text-muted",
  },

  inverse: {
    eyebrow: "text-golden",
    title: "text-ivory",
    description: "text-sage",
  },
} as const;

export type SectionHeadingProps = Omit<ComponentPropsWithoutRef<"header">, "title" | "children"> &
  VariantProps<typeof sectionHeadingVariants> & {
    title: ReactNode;
    eyebrow?: string;
    description?: ReactNode;
    tone?: keyof typeof sectionHeadingTones;
    as?: "h2" | "h3" | "h4";
    headingId?: string;
  };

export function SectionHeading({
  title,
  eyebrow,
  description,
  align,
  tone = "default",
  as: Heading = "h2",
  headingId,
  className,
  ...props
}: SectionHeadingProps) {
  const colors = sectionHeadingTones[tone];

  return (
    <header className={cn(sectionHeadingVariants({ align }), className)} {...props}>
      {eyebrow && (
        <span className={cn("text-small font-semibold tracking-widest uppercase", colors.eyebrow)}>
          {eyebrow}
        </span>
      )}

      <Heading id={headingId} className={colors.title}>
        {title}
      </Heading>

      {description != null && (
        <p className={cn("max-w-reading text-lead", colors.description)}>{description}</p>
      )}
    </header>
  );
}
