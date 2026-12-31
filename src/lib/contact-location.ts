import { hasExactDataProperties } from "@/lib/object-validators";
import { BRAZILIAN_STATES } from "@/types/contact";
import type { BrazilianState, ContactLocation } from "@/types/contact";

const CITY_NAME_PATTERN = /^[A-Za-zÀ-ÖØ-öø-ÿ]+(?:[ '’-][A-Za-zÀ-ÖØ-öø-ÿ]+)*$/u;

export function isValidBrazilianState(value: unknown): value is BrazilianState {
  return typeof value === "string" && BRAZILIAN_STATES.some((state) => state === value);
}

export function isValidCityName(value: unknown): value is string {
  return typeof value === "string" && CITY_NAME_PATTERN.test(value.normalize("NFC"));
}

export function isValidContactLocation(value: unknown): value is ContactLocation {
  if (!hasExactDataProperties(value, ["city", "state"])) {
    return false;
  }

  return isValidCityName(value.city) && isValidBrazilianState(value.state);
}

export function formatContactLocation(value: unknown): string | null {
  if (!isValidContactLocation(value)) {
    return null;
  }

  const city = value.city.normalize("NFC");

  return `${city}, ${value.state}`;
}
