import { MissionCard } from "@/components/home/mission-card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { missionItems } from "@/data/mission";

export function Mission() {
  return (
    <section aria-labelledby="mission-title" className="bg-sage py-section">
      <Container>
        <SectionHeading
          headingId="mission-title"
          eyebrow="Nossa atuação"
          title="Duas frentes, um mesmo propósito."
          description="A proteção e o acolhimento caminham juntos no Canil Foster, unidos pelo respeito e pelo cuidado com cada vida."
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 gap-card-gap md:grid-cols-2">
          {missionItems.map((item) => (
            <MissionCard key={item.action.href} item={item} />
          ))}
        </div>
      </Container>
    </section>
  );
}
