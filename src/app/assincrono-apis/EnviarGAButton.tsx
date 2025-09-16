"use client";

import { sendGAEvent } from "@/lib/gtag";

export default function EnviarGAButton({ valor }: { valor: number }) {
  return (
    <button
      onClick={() =>
        sendGAEvent("usd_rate", {
          compra: valor,
          moeda: "USD/BRL",
          debug_mode: true,
        })
      }
      className="rounded-md bg-black px-3 py-1.5 text-white hover:opacity-90 dark:bg-white dark:text-black"
    >
      Enviar para GA4
    </button>
  );
}
