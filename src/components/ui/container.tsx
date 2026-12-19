import type { ComponentPropsWithoutRef } from "react";

type ContainerProps = ComponentPropsWithoutRef<"div">;

export function Container({
  children,
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-content px-gutter ${className ?? ""}`}
      {...props}
    >
      {children}
    </div>
  );
}