import { FAQSection } from "@/components/shared/faq-section";
import { screeningFAQ } from "@/data/commitment";

export function ScreeningFAQ() {
  return (
    <FAQSection
      headingId="screening-faq-title"
      description="É natural ter dúvidas antes de assumir uma responsabilidade como essa. Reunimos algumas respostas para ajudar você a se preparar."
      items={screeningFAQ}
    />
  );
}
