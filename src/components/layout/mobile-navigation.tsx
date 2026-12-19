"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { contactNavigation, mainNavigation } from "@/data/navigation";
import { NavigationLink } from "@/components/layout/navigation-link";

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);

  const buttonRef = useRef<HTMLButtonElement>(null);
  const navigationRef = useRef<HTMLElement>(null);

  const menuId = useId();

  function toggleMenu() {
    setIsOpen((previous) => !previous);
  }

  function closeMenu() {
    setIsOpen(false);
  }

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    }

    function handleOutsideClick(event: MouseEvent) {
      if (!(event.target instanceof Node)) return;

      const clickedButton = buttonRef.current?.contains(event.target);
      const clickedNavigation = navigationRef.current?.contains(event.target);

      if (!clickedButton && !clickedNavigation) {
        setIsOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("click", handleOutsideClick);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleOutsideClick);
    };
  }, [isOpen]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 64rem)");

    function handleBreakpointChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setIsOpen(false);
      }
    }

    mediaQuery.addEventListener("change", handleBreakpointChange);

    return () => {
      mediaQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, []);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={toggleMenu}
        className="inline-flex size-11 shrink-0 items-center justify-center rounded-button text-forest transition-colors duration-200 ease-foster hover:bg-sage lg:hidden"
      >
        {isOpen ? <X size={28} aria-hidden="true" /> : <Menu size={28} aria-hidden="true" />}
      </button>

      <nav
        ref={navigationRef}
        id={menuId}
        aria-label="Navegação principal"
        hidden={!isOpen}
        className="w-full basis-full border-t border-forest/10 py-6 lg:hidden"
      >
        <ul className="flex flex-col gap-1">
          {mainNavigation.map(({ label, href }) => (
            <li key={href}>
              <NavigationLink
                href={contactNavigation.href}
                variant="contact"
                onNavigate={closeMenu}
                className="mt-6 w-full"
              >
                {contactNavigation.label}
              </NavigationLink>
            </li>
          ))}
        </ul>

        <Link
          href={contactNavigation.href}
          onNavigate={closeMenu}
          className={buttonVariants({
            variant: "primary",
            size: "md",
            fullWidth: true,
            className: "mt-6",
          })}
        >
          {contactNavigation.label}
        </Link>
      </nav>
    </>
  );
}
