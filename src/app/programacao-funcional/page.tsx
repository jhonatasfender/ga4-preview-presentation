import dynamic from "next/dynamic";

const CodeBlock = dynamic(() => import("@/components/CodeBlock"));

type Evento = { tipo: string };

function contarEventosPorTipo(eventos: Evento[]): Record<string, number> {
  return eventos.reduce<Record<string, number>>((acc, { tipo }) => {
    acc[tipo] = (acc[tipo] ?? 0) + 1;
    return acc;
  }, {});
}

export default function ProgramacaoFuncionalPage() {
  const eventosExemplo: Evento[] = [
    { tipo: "click" },
    { tipo: "scroll" },
    { tipo: "click" },
    { tipo: "page_view" },
    { tipo: "click" },
  ];

  const resultado = contarEventosPorTipo(eventosExemplo);

  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="mb-2 text-2xl font-semibold">5. Programação Funcional</h1>
      <section className="mt-4 space-y-4">
        <div>
          <h2 className="mb-1 text-lg font-medium">Cenário</h2>
          <CodeBlock
            language="json"
            code={JSON.stringify(eventosExemplo, null, 2)}
          />
        </div>
        <div>
          <h2 className="mb-1 text-lg font-medium">Resultado</h2>
          <CodeBlock
            language="json"
            code={JSON.stringify(resultado, null, 2)}
          />
        </div>
      </section>
    </main>
  );
}
