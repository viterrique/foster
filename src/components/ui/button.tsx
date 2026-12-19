import type { ComponentPropsWithoutRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/cn";

export const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2",
    "rounded-button border",
    "font-body font-semibold",
    "text-center",
    "transition-colors duration-200 ease-foster",
    "focus-visible:outline-2 focus-visible:outline-offset-4",
    "disabled:opacity-50",
    "[&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        primary: [
          "border-transparent bg-primary text-surface",
          "not-disabled:hover:bg-secondary",
          "active:bg-forest",
          "focus-visible:outline-forest",
        ],

        secondary: [
          "border-primary bg-transparent text-primary",
          "not-disabled:hover:bg-primary not-disabled:hover:text-surface",
          "active:bg-secondary",
          "focus-visible:outline-forest",
        ],

        accent: [
          "border-transparent bg-accent text-surface",
          "not-disabled:hover:bg-saddle-dark",
          "active:bg-saddle-darker",
          "focus-visible:outline-saddle",
        ],

        golden: [
          "border-transparent bg-golden text-forest",
          "not-disabled:hover:bg-ivory",
          "active:bg-sage",
          "focus-visible:outline-ivory",
        ],

        outlineLight: [
          "border-ivory bg-transparent text-ivory",
          "not-disabled:hover:bg-ivory not-disabled:hover:text-forest",
          "active:bg-sage",
          "focus-visible:outline-ivory",
        ],
      },

      size: {
        sm: "min-h-10 px-4 py-2 text-sm",
        md: "min-h-12 px-6 py-3 text-base",
        lg: "min-h-14 px-8 py-4 text-lg",
      },

      fullWidth: {
        true: "w-full",
        false: "w-auto",
      },
    },

    defaultVariants: {
      variant: "primary",
      size: "md",
      fullWidth: false,
    },
  },
);

export type ButtonProps = ComponentPropsWithoutRef<"button"> & VariantProps<typeof buttonVariants>;

export function Button({
  children,
  className,
  variant,
  size,
  fullWidth,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size, fullWidth }), className)}
      {...props}
    >
      {children}
    </button>
  );
}
