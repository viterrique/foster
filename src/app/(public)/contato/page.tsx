import type { Metadata } from "next";

import { ContactHero } from "@/components/contact/contact-hero";
import { ContactServices } from "@/components/contact/contact-services";
import { ContactReturn } from "@/components/contact/contact-return";
import { ContactInformation } from "@/components/contact/contact-information";
import { primaryContactServices, additionalContactServices } from "@/data/contact-services";
import { getContactPurpose } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contato | Canil Foster",
  description:
    "Conheça os canais de atendimento do Canil Foster e encontre orientações sobre aquisição, adoção, reacolhimento responsável e visitas.",
};

export default function ContactPage() {
  const visibleServices = primaryContactServices.filter(
    ({ purpose }) => getContactPurpose(purpose).status !== "closed",
  );

  const visibleAdditionalServices = additionalContactServices.filter(
    ({ purpose }) => getContactPurpose(purpose).status !== "closed",
  );

  const hasServices = visibleServices.length > 0 || visibleAdditionalServices.length > 0;

  return (
    <main>
      <ContactHero hasServices={hasServices} hasReturnSection />

      <ContactServices services={visibleServices} additionalServices={visibleAdditionalServices} />

      <ContactReturn hasServices={hasServices} />

      <ContactInformation />
    </main>
  );
}
