"use client";

import { ArrowUp } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

const MIN_PAGE_HEIGHT_IN_VIEWPORTS = 2;
const SCROLL_THRESHOLD_IN_VIEWPORTS = 1;

export function BackToTop() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    function updateVisibility() {
      const viewportHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollPosition = window.scrollY;

      const isLongPage = documentHeight >= viewportHeight * MIN_PAGE_HEIGHT_IN_VIEWPORTS;

      const hasScrolledEnough = scrollPosition >= viewportHeight * SCROLL_THRESHOLD_IN_VIEWPORTS;

      setIsVisible(isLongPage && hasScrolledEnough);
    }

    const resizeObserver = new ResizeObserver(updateVisibility);

    resizeObserver.observe(document.body);

    window.addEventListener("scroll", updateVisibility, {
      passive: true,
    });

    window.addEventListener("resize", updateVisibility);

    const frameId = window.requestAnimationFrame(updateVisibility);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
      resizeObserver.disconnect();
    };
  }, [pathname]);

  if (!isVisible) {
    return null;
  }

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
