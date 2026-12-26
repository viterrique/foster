import { DocumentList } from "@/components/transparency/document-list";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { transparencySectionIds } from "@/config/routes";

export function TransparencyDocuments() {
  return (
    <section
      id={transparencySectionIds.documents}
      aria-labelledby="transparency-documents-title"
      className="bg-surface py-section-compact"
    >
      <Container>
        <SectionHeading
          data-back-to-top-avoid
          headingId="transparency-documents-title"
          eyebrow="Documentação institucional"
          title="Nossos compromissos documentados."
          description="Queremos facilitar o acesso às informações sobre a constituição, a regularidade e os princípios que orientam as atividades do Foster."
          align="center"
        />

        <div className="mt-10 lg:mt-12">
          <DocumentList />
        </div>

        <p
          data-back-to-top-avoid
          className="mx-auto mt-6 max-w-reading text-center text-small leading-relaxed text-pretty text-muted"
        >
          Os documentos disponibilizados para consulta pública poderão ter informações pessoais ou
          confidenciais omitidas para preservar a privacidade e a segurança das pessoas envolvidas.
        </p>
      </Container>
    </section>
  );
}
