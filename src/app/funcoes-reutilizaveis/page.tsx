import PrecoList from "./PrecoList";
import { formatarPreco } from "./format";
import dynamic from "next/dynamic";
import Image from "next/image";

const CodeBlock = dynamic(() => import("@/components/CodeBlock"));

export default function FuncoesReutilizaveisPage() {
  const precos = [50, 120, 250];
  const exemplosFormatados = precos.map(formatarPreco);

  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="mb-2 text-2xl font-semibold">3. Funções Reutilizáveis</h1>
      <p className="text-neutral-600">
        Crie funções pequenas e reutilizáveis para encapsular comportamentos
        comuns.
      </p>

      <section className="mt-4 space-y-3">
        <h2 className="text-lg font-medium">Cenário</h2>
        <CodeBlock language="tsx" code={`const precos = [50, 120, 250];`} />

        <h2 className="text-lg font-medium">Função</h2>
        <CodeBlock
          language="tsx"
          code={`function formatarPreco(valor) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(valor);
}`}
        />

        <h2 className="text-lg font-medium">Preços formatados</h2>
        <div className="mb-2 text-xs text-neutral-500">
          Pré-formatado no servidor: {exemplosFormatados.join(", ")}
        </div>
        <PrecoList precos={precos} />
      </section>
      <div className="mt-8">
        <Image
          src="/gifs/Peek%202025-09-16%2002-26.gif"
          alt="Demonstração de envio de eventos de preços para o GA4"
          width={1200}
          height={675}
          unoptimized
          className="w-full max-w-3xl rounded-md border border-neutral-200 dark:border-neutral-800"
        />
      </div>
    </main>
  );
}
