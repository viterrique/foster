import { CircleCheck, CircleMinus, ClipboardList, Clock, Heart, HeartPulse } from "lucide-react";

import { Badge, type BadgeProps } from "@/components/ui/badge";
import type { AnimalStatus } from "@/types/animal";

type AnimalStatusConfig = {
  label: string;
  variant: NonNullable<BadgeProps["variant"]>;
  icon: NonNullable<BadgeProps["icon"]>;
};

const animalStatusConfig = {
  assessment: {
    label: "Em avaliação",
    variant: "info",
    icon: ClipboardList,
  },

  recovering: {
    label: "Em recuperação",
    variant: "info",
    icon: HeartPulse,
  },

  available: {
    label: "Disponível",
    variant: "success",
    icon: CircleCheck,
  },

  reserved: {
    label: "Reservado",
    variant: "warning",
    icon: Clock,
  },

  sold: {
    label: "Vendido",
    variant: "neutral",
    icon: CircleCheck,
  },

  adopted: {
    label: "Adotado",
    variant: "neutral",
    icon: Heart,
  },

  unavailable: {
    label: "Indisponível",
    variant: "neutral",
    icon: CircleMinus,
  },
} as const satisfies Record<AnimalStatus, AnimalStatusConfig>;

export type AnimalStatusBadgeProps = {
  status: AnimalStatus;
  size?: BadgeProps["size"];
  className?: string;
};

export function AnimalStatusBadge({ status, size = "sm", className }: AnimalStatusBadgeProps) {
  const { label, variant, icon } = animalStatusConfig[status];

  return (
    <Badge variant={variant} icon={icon} size={size} className={className}>
      {label}
    </Badge>
  );
}
