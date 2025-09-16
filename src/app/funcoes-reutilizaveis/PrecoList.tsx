"use client";

import { sendGAEvent } from "@/lib/gtag";
import { formatarPreco } from "./format";

type PrecoListProps = {
  precos: number[];
};

export default function PrecoList({ precos }: PrecoListProps) {
  return (
    <ul className="space-y-2">
      {precos.map((valor, index) => {
        const precoFormatado = formatarPreco(valor);
        return (
          <li
            key={`${valor}-${index}`}
            className="flex items-center justify-between rounded-md border border-neutral-200 p-3 text-sm dark:border-neutral-800"
          >
            <span>{precoFormatado}</span>
            <button
              onClick={() =>
                sendGAEvent("price_click", {
                  valor: precoFormatado,
                  moeda: "BRL",
                  debug_mode: true,
                })
              }
              className="rounded-md bg-black px-3 py-1.5 text-white hover:opacity-90 dark:bg-white dark:text-black"
              aria-label={`Enviar preço ${precoFormatado} para o GA4`}
            >
              Enviar para GA4
            </button>
          </li>
        );
      })}
    </ul>
  );
}
