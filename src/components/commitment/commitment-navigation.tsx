import { PageNavigation } from "@/components/shared/page-navigation";
import { commitmentNavigationItems } from "@/data/commitment-navigation";

export function CommitmentNavigation() {
  return (
    <PageNavigation
      ariaLabel="Navegação da página Compromisso Foster"
      items={commitmentNavigationItems}
    />
  );
}
