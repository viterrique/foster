import type { Metadata } from "next";
import { Clock3 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Transparência | Canil Foster",
  description:
    "Conheça o modelo de sustentabilidade do Canil Foster, a destinação planejada dos recursos da venda dos pastores-alemães e nosso compromisso com a transparência na gestão do canil e do abrigo.",
};

export default function TransparencyPage() {
  return (
    <main>
      <section aria-labelledby="transparency-title" className="bg-ivory py-section">
        <Container>
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <p className="text-small font-semibold tracking-widest text-saddle-dark uppercase">
              Transparência
            </p>

            <h1
              id="transparency-title"
              className="mt-4 text-balance text-heading max-[430px]:text-[clamp(2rem,10vw,2.625rem)]"
            >
              O cuidado também se constrói com transparência.
            </h1>

            <p className="mt-6 max-w-reading text-lead text-pretty text-muted">
              Queremos que você saiba como cada recurso contribuirá para a manutenção do Foster e
              para o cuidado com todos os animais que estiverem sob nossa responsabilidade.
            </p>

            <div className="mt-8">
              <Badge variant="default" size="md" icon={Clock3}>
                Projeto em fase de implantação
              </Badge>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
