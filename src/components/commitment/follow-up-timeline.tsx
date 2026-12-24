import { ProcessTimeline } from "@/components/shared/process-timeline";
import { followUpSteps } from "@/data/commitment";

export function FollowUpTimeline() {
  return (
    <div className="mt-12 border-t border-moss/25 pt-12 lg:mt-16 lg:pt-16">
      <div className="mx-auto max-w-3xl text-center">
        <h3 className="text-h3 text-balance text-forest">Cada fase tem seu próprio tempo.</h3>

        <p className="mt-5 text-body text-pretty text-muted">
          Cada animal tem uma história, uma personalidade e um ritmo de adaptação. Por isso, a
          frequência e as orientações do nosso acompanhamento serão definidas de acordo com as
          necessidades de cada família.
        </p>
      </div>

      <ProcessTimeline
        steps={followUpSteps}
        className="mx-auto mt-10 max-w-3xl lg:mt-12"
        headingAs="h4"
      />
    </div>
  );
}
