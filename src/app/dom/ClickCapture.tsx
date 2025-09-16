"use client";

import { useEffect } from "react";
import { formatTimestamp } from "./utils";

export function ClickCapture() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest(
        ".adicionar-carrinho",
      ) as HTMLButtonElement | null;
      if (!target) return;

      const id = target.dataset.id ?? "";
      const nome = target.dataset.nome ?? "";
      const timestamp = formatTimestamp(new Date());

      console.log({ id, nome, timestamp });
    };

    document.addEventListener("click", handleClick);
    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, []);

  return null;
}
