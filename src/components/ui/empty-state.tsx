import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/cn";

export type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
};

export function EmptyState({ icon: Icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center",
        "rounded-card bg-surface",
        "px-6 py-12 text-center md:py-16",
        className,
      )}
    >
      <div className="flex size-20 items-center justify-center rounded-full bg-sage">
        <Icon size={40} strokeWidth={1.5} aria-hidden="true" className="text-sage-dark" />
      </div>

      <h3 className="mt-6">{title}</h3>

      {description && <p className="mt-3 max-w-md text-body text-muted">{description}</p>}

      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
