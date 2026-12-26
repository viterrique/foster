import { PageNavigation } from "@/components/shared/page-navigation";
import { transparencyNavigationItems } from "@/data/transparency-navigation";

export function TransparencyNavigation() {
  if (transparencyNavigationItems.length < 2) {
    return null;
  }

  return (
    <PageNavigation
      ariaLabel="Navegação da página Transparência do Foster"
      items={transparencyNavigationItems}
      desktopLayout="balanced"
    />
  );
}
