import { PageNavigation } from "@/components/shared/page-navigation";
import { aboutNavigationItems } from "@/data/about-navigation";

export function AboutNavigation() {
  return (
    <PageNavigation ariaLabel="Navegação da página Sobre o Foster" items={aboutNavigationItems} />
  );
}
