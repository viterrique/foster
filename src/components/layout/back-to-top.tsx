"use client";

import { ArrowUp } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export function BackToTop() {
  return (
    <Button
      type="button"
      variant="primary"
      aria-label="Voltar ao topo"
      className={cn(
        "fixed right-5 bottom-5 z-30",
        "size-12 rounded-full! p-0",
        "border-ivory/70 text-ivory shadow-md",
        "focus-visible:ring-2 focus-visible:ring-ivory focus-visible:outline-forest",
        "lg:right-8 lg:bottom-8 lg:size-13",
      )}
    >
      <ArrowUp size={24} strokeWidth={2} aria-hidden="true" />
    </Button>
  );
}
