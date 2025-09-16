"use client";

import { useState } from "react";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export default function DataLayerDemo() {
  const [ultimoEvento, setUltimoEvento] = useState<Record<
    string,
    unknown
  > | null>(null);

  function pushLoginSucesso() {
    if (typeof window === "undefined") return;
    const payload = {
      event: "login_sucesso",
      user_id: "user_12345",
      method: "email_password",
      timestamp: Date.now(),
    };
    window.dataLayer = window.dataLayer ?? [];
    window.dataLayer.push(payload);
    setUltimoEvento(payload);
  }

  return (
    <div className="space-y-3">
      <button
        onClick={pushLoginSucesso}
        className="rounded-md bg-black px-3 py-2 text-white hover:opacity-90 dark:bg-white dark:text-black"
      >
        Disparar login_sucesso no Data Layer
      </button>
      {ultimoEvento ? (
        <pre className="overflow-auto rounded-md border border-neutral-200 bg-neutral-50 p-3 text-xs dark:border-neutral-800 dark:bg-neutral-900">
          {JSON.stringify(ultimoEvento, null, 2)}
        </pre>
      ) : null}
    </div>
  );
}
