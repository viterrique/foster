"use client";

import type { ComponentProps } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cva, type VariantProps } from "class-variance-authority";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { routes, type AppRoute } from "@/config/routes";

const navigationLinkVariants = cva(
  "items-center text-base transition-colors duration-200 ease-foster",
  {
    variants: {
      variant: {
        desktop: ["inline-flex min-h-11", "font-medium text-forest hover:text-saddle-dark"],

        mobile: [
          "flex min-h-12 rounded-button px-3",
          "border-l-2 border-transparent",
          "font-medium text-forest hover:bg-sage",
        ],

        contact: buttonVariants({
          variant: "primary",
          size: "md",
        }),
      },

      active: {
        true: "",
        false: "",
      },
    },

    compoundVariants: [
      {
        variant: "desktop",
        active: true,
        className: ["text-saddle-dark", "underline decoration-2 underline-offset-8"],
      },
      {
        variant: "mobile",
        active: true,
        className: ["border-saddle-dark bg-sage", "font-semibold text-saddle-dark"],
      },
      {
        variant: "contact",
        active: true,
        className: "underline decoration-2 underline-offset-4",
      },
    ],

    defaultVariants: {
      variant: "desktop",
      active: false,
    },
  },
);

export type NavigationLinkProps = Pick<VariantProps<typeof navigationLinkVariants>, "variant"> &
  Pick<ComponentProps<typeof Link>, "onNavigate" | "children" | "className"> & {
    href: AppRoute;
  };

export function NavigationLink({
  href,
  children,
  variant,
  onNavigate,
  className,
}: NavigationLinkProps) {
  const pathname = usePathname();

  const isCurrentPage = pathname === href;

  const isActive = isCurrentPage || (href !== routes.home && pathname.startsWith(`${href}/`));

  return (
    <Link
      href={href}
      onNavigate={onNavigate}
      aria-current={isCurrentPage ? "page" : undefined}
      className={cn(navigationLinkVariants({ variant, active: isActive }), className)}
    >
      {children}
    </Link>
  );
}
