import Image from "next/image";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/cn";

const logoAssets = {
  horizontal: {
    src: "/brand/logo-horizontal.svg",
    width: 667,
    height: 367,
  },
  vertical: {
    src: "/brand/logo-vertical.svg",
    width: 366,
    height: 535,
  },
  monochrome: {
    src: "/brand/logo-monochrome.svg",
    width: 667,
    height: 367,
  },
  inverse: {
    src: "/brand/logo-inverse.svg",
    width: 667,
    height: 367,
  },
  symbol: {
    src: "/brand/logo-symbol.svg",
    width: 300,
    height: 367,
  },
} as const;

const logoVariants = cva("block w-auto max-w-full", {
  variants: {
    size: {
      sm: "h-10",
      md: "h-16",
      lg: "h-24",
      xl: "h-36",
    },
  },

  defaultVariants: {
    size: "md",
  },
});

export type LogoProps = VariantProps<typeof logoVariants> & {
  variant?: keyof typeof logoAssets;
  alt?: string;
  className?: string;
};

export function Logo({ variant = "horizontal", size, alt = "Canil Foster", className }: LogoProps) {
  const { src, width, height } = logoAssets[variant];

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={cn(logoVariants({ size }), className)}
      unoptimized
    />
  );
}
