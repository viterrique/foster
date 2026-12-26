import { FAQSection } from "@/components/shared/faq-section";
import { Container } from "@/components/ui/container";
import { transparencySectionIds } from "@/config/routes";
import { transparencyFAQ } from "@/data/transparency-faq";

export function TransparencyFAQ() {
  return (
    <div id={transparencySectionIds.faq} className="bg-ivory py-section-compact">
      <Container>
        <FAQSection
          headingId="transparency-faq-title"
          headingAs="h2"
          title="Dúvidas frequentes"
          description="Entenda melhor como pretendemos conciliar a criação responsável, o acolhimento de animais e a sustentabilidade do Foster."
          items={transparencyFAQ}
          className="mt-0 border-t-0 pt-0 lg:mt-0 lg:pt-0"
        />
      </Container>
    </div>
  );
}
