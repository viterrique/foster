import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import type { MissionItem } from "@/data/mission";
import { cn } from "@/lib/cn";

export type MissionCardProps = {
  item: MissionItem;
};

export function MissionCard({ item }: MissionCardProps) {
  const { title, description, image, icon: Icon, action } = item;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-card bg-surface shadow-card transition-shadow duration-200 ease-foster focus-within:shadow-card-hover hover:shadow-card-hover">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1280px) 584px, (min-width: 768px) 46vw, 92vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col p-6 lg:p-8">
        <div className="flex items-center gap-3">
          <Icon size={32} aria-hidden="true" className="shrink-0 text-saddle" />

          <h3>{title}</h3>
        </div>

        <p className="mt-4 text-body text-muted">{description}</p>

        <div className="mt-auto pt-8">
          <Link
            href={action.href}
            data-back-to-top-avoid
            className={cn(
              buttonVariants({
                variant: "primary",
                size: "md",
              }),
              "w-full lg:w-auto",
            )}
          >
            {action.label}
            <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
