import { FAQSection } from "@/components/shared/faq-section";
import { returnFAQ } from "@/data/commitment";

export function ReturnFAQ() {
  return (
    <FAQSection
      headingId="return-faq-title"
      title="Dúvidas sobre o reacolhimento"
      description="Sabemos que essa decisão pode trazer muitas dúvidas. Queremos que você tenha as informações necessárias para conversar conosco com tranquilidade."
      items={returnFAQ}
    />
  );
}
