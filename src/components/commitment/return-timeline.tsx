import { ProcessTimeline } from "@/components/shared/process-timeline";
import { returnSteps } from "@/data/commitment";

export function ReturnTimeline() {
  return (
    <section
      aria-labelledby="return-timeline-title"
      className="mt-12 border-t border-moss/25 pt-12 lg:mt-16 lg:pt-16"
    >
      <div
        data-back-to-top-avoid
        className="mx-auto max-w-3xl"
      >
        <div className="text-center">
          <h3
            id="return-timeline-title"
            className="text-h3 text-balance text-forest"
          >
            Como funciona o reacolhimento?
          </h3>

          <p className="mt-5 text-body text-pretty text-muted">
            Sabemos que essa pode ser uma decisão difícil. Por isso,
            queremos tornar esse momento tão tranquilo e seguro quanto
            possível, respeitando sua história e as necessidades do
            seu amigo.
          </p>
        </div>

        <ProcessTimeline
          steps={returnSteps}
          headingAs="h4"
          className="mt-10 lg:mt-12"
        />

        <div className="mt-10 border-l-2 border-golden pl-5 lg:mt-12">
          <p className="text-body font-medium text-forest">
            Nenhum animal reacolhido pelo Foster será colocado novamente
            à venda. Todos terão a oportunidade de encontrar um novo lar
            por meio da adoção responsável, respeitando seu tempo e suas
            condições de saúde e bem-estar.
          </p>
        </div>
      </div>
    </section>
  );
}