import { hasExactDataProperties } from "@/lib/object-validators";
import { SERVICE_AREA_SCOPES } from "@/types/contact";
import type { ServiceArea, ServiceAreaScope } from "@/types/contact";

const SERVICE_AREA_SCOPE_LABELS = {
  municipal: "no município onde o Foster está localizado",
  regional: "em nossa região",
  statewide: "em todo o estado",
  national: "em todo o Brasil",
  international: "no Brasil e no exterior",
  individual: "mediante avaliação individual",
} as const satisfies Record<ServiceAreaScope, string>;

export function isValidServiceAreaScope(value: unknown): value is ServiceAreaScope {
  return typeof value === "string" && SERVICE_AREA_SCOPES.some((scope) => scope === value);
}

export function isValidServiceArea(value: unknown): value is ServiceArea {
  if (!hasExactDataProperties(value, ["acquisition", "adoption", "rescue"])) {
    return false;
  }

  return (
    isValidServiceAreaScope(value.acquisition) &&
    isValidServiceAreaScope(value.adoption) &&
    value.rescue === "individual"
  );
}

export function formatServiceAreaScope(value: unknown): string | null {
  if (!isValidServiceAreaScope(value)) {
    return null;
  }

  return SERVICE_AREA_SCOPE_LABELS[value];
}

export function formatServiceArea(value: unknown): string | null {
  if (!isValidServiceArea(value)) {
    return null;
  }

  const { acquisition, adoption } = value;

  if (acquisition === "individual" && adoption === "individual") {
    return "Para aquisição e adoção, avaliamos individualmente a possibilidade de atendimento em cada região, considerando a distância e a viabilidade do acompanhamento.";
  }

  const acquisitionScope = formatServiceAreaScope(acquisition);
  const adoptionScope = formatServiceAreaScope(adoption);

  if (!acquisitionScope || !adoptionScope) {
    return null;
  }

  if (acquisition === adoption) {
    return `Atendemos famílias interessadas na aquisição de pastores e na adoção de animais ${acquisitionScope}.`;
  }

  if (acquisition === "individual") {
    return `Para a aquisição de pastores, avaliamos individualmente a possibilidade de atendimento em cada região. Para a adoção de animais, atendemos famílias ${adoptionScope}.`;
  }

  if (adoption === "individual") {
    return `Para a aquisição de pastores, atendemos famílias ${acquisitionScope}. Para a adoção de animais, avaliamos individualmente a possibilidade de atendimento em cada região.`;
  }

  return `Atendemos famílias ${acquisitionScope} para a aquisição de pastores e ${adoptionScope} para a adoção de animais.`;
}
