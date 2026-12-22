"use client";

import { ArrowUp } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

const MIN_PAGE_HEIGHT_IN_VIEWPORTS = 2;
const SCROLL_THRESHOLD_IN_VIEWPORTS = 1;
const COLLISION_GAP = 8;

export function BackToTop() {
  const pathname = usePathname();

  const containerRef = useRef<HTMLDivElement>(null);

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let frameId: number | null = null;

    function hasCollision() {
      const container = containerRef.current;

      if (!container) return false;

      const buttonRect = container.getBoundingClientRect();

      const protectedElements = document.querySelectorAll<HTMLElement>("[data-back-to-top-avoid]");

      return Array.from(protectedElements).some((element) => {
        const rect = element.getBoundingClientRect();

        if (!rect.width || !rect.height) return false;

        return (
          buttonRect.right + COLLISION_GAP > rect.left &&
          buttonRect.left - COLLISION_GAP < rect.right &&
          buttonRect.bottom + COLLISION_GAP > rect.top &&
          buttonRect.top - COLLISION_GAP < rect.bottom
        );
      });
    }

    function updateVisibility() {
      frameId = null;

      const viewportHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollPosition = window.scrollY;

      const isLongPage = documentHeight >= viewportHeight * MIN_PAGE_HEIGHT_IN_VIEWPORTS;

      const hasScrolledEnough = scrollPosition >= viewportHeight * SCROLL_THRESHOLD_IN_VIEWPORTS;

      const hasFocus = containerRef.current?.contains(document.activeElement);

      const shouldShow = isLongPage && hasScrolledEnough && (hasFocus || !hasCollision());

      setIsVisible(shouldShow);
    }

    function scheduleUpdate() {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(updateVisibility);
    }

    const resizeObserver = new ResizeObserver(scheduleUpdate);

    resizeObserver.observe(document.body);

    window.addEventListener("scroll", scheduleUpdate, {
      passive: true,
    });

    window.addEventListener("resize", scheduleUpdate);
    document.addEventListener("focusin", scheduleUpdate);
    document.addEventListener("focusout", scheduleUpdate);

    scheduleUpdate();

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }

      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);

      document.removeEventListener("focusin", scheduleUpdate);
      document.removeEventListener("focusout", scheduleUpdate);

      resizeObserver.disconnect();
    };
  }, [pathname]);

  function handleBackToTop() {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const siteLogo = document.getElementById("site-logo");

    siteLogo?.focus({ preventScroll: true });

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "instant" : "smooth",
    });
  }

  return (
    <div
      ref={containerRef}
      className="back-to-top pointer-events-none fixed z-30 size-12 lg:size-13"
    >
      <Button
        type="button"
        variant="primary"
        aria-label="Voltar ao topo"
        onClick={handleBackToTop}
        inert={!isVisible}
        className={cn(
          "size-full rounded-full! p-0",
          "border-ivory/70 text-ivory shadow-md",
          "focus-visible:ring-2 focus-visible:ring-ivory focus-visible:outline-forest",
          "transition-[opacity,translate,background-color,visibility]",
          "duration-200 ease-foster",
          "motion-reduce:transition-none",
          isVisible
            ? "pointer-events-auto visible translate-y-0 opacity-100"
            : "pointer-events-none invisible translate-y-2 opacity-0",
        )}
      >
        <ArrowUp size={24} strokeWidth={2} aria-hidden="true" />
      </Button>
    </div>
  );
}
