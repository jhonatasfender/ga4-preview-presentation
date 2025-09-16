"use client";

import { sendGAEvent } from "@/lib/gtag";
import Image from "next/image";

type ItemPedido = {
  nome: string;
  preco: number;
};

type Pedido = {
  id: number;
  cliente: { nome: string; email: string };
  itens: ItemPedido[];
  status: string;
};

type ResumoPedido = {
  id: number;
  total: number;
  quantidadeItens: number;
};

function resumirPedido(pedido: Pedido): ResumoPedido {
  const total = pedido.itens.reduce((acumulado, itemAtual) => {
    const precoNumerico = Number(itemAtual.preco);
    return acumulado + (Number.isNaN(precoNumerico) ? 0 : precoNumerico);
  }, 0);

  return {
    id: pedido.id,
    total,
    quantidadeItens: pedido.itens.length,
  };
}

export default function StringsObjetosPage() {
  const pedidoExemplo: Pedido = {
    id: 987,
    cliente: { nome: "João Silva", email: "joao@email.com" },
    itens: [
      { nome: "Camiseta", preco: 50 },
      { nome: "Calça", preco: 120 },
    ],
    status: "pago",
  };

  const resumo = resumirPedido(pedidoExemplo);

  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="mb-2 text-2xl font-semibold">2. Strings e Objetos</h1>

      <section className="mt-4 space-y-4">
        <div>
          <h2 className="mb-1 text-lg font-medium">Cenário</h2>
          <p className="text-neutral-600">
            Recebemos um objeto de pedido e precisamos extrair um resumo para o
            GA4.
          </p>
          <pre className="mt-2 overflow-auto rounded-md border border-neutral-200 bg-neutral-50 p-3 text-sm dark:border-neutral-800 dark:bg-neutral-900">
            {JSON.stringify(pedidoExemplo, null, 2)}
          </pre>
        </div>

        <div>
          <h2 className="mb-1 text-lg font-medium">Resultado esperado</h2>
          <pre className="mt-2 overflow-auto rounded-md border border-neutral-200 bg-neutral-50 p-3 text-sm dark:border-neutral-800 dark:bg-neutral-900">
            {JSON.stringify(resumo, null, 2)}
          </pre>
          <button
            onClick={() =>
              sendGAEvent("order_summary", {
                id: resumo.id,
                total: resumo.total,
                quantidadeItens: resumo.quantidadeItens,
                debug_mode: true,
              })
            }
            className="mt-3 rounded-md bg-black px-3 py-2 text-white hover:opacity-90 dark:bg-white dark:text-black"
          >
            Enviar para GA4
          </button>
        </div>
      </section>
      <div className="mt-8">
        <Image
          src="/gifs/Peek%202025-09-16%2002-15.gif"
          alt="Demonstração do DebugView recebendo eventos order_summary"
          width={1200}
          height={675}
          unoptimized
          className="w-full max-w-3xl rounded-md border border-neutral-200 dark:border-neutral-800"
        />
      </div>
    </main>
  );
}
