import type { ComponentPropsWithoutRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/cn";

const badgeVariants = cva(
  [
    "inline-flex w-fit max-w-full items-center gap-1.5",
    "rounded-full",
    "font-body font-semibold",
    "[&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        default: "bg-sage text-sage-dark",
        success: "bg-success text-success-foreground",
        warning: "bg-warning text-warning-foreground",
        info: "bg-info text-info-foreground",
        neutral: "bg-neutral text-neutral-foreground",
      },

      size: {
        sm: "px-2 py-0.5 text-caption",
        md: "px-3 py-1 text-small",
      },
    },

    defaultVariants: {
      variant: "default",
      size: "sm",
    },
  },
);

export type BadgeProps = Omit<ComponentPropsWithoutRef<"span">, "children"> &
  VariantProps<typeof badgeVariants> & {
    children: string;
    icon?: LucideIcon;
  };

export function Badge({ children, variant, size, icon: Icon, className, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, size }), className)} {...props}>
      {Icon && <Icon size={size === "md" ? 16 : 14} aria-hidden="true" />}

      <span className="min-w-0 wrap-anywhere">{children}</span>
    </span>
  );
}
