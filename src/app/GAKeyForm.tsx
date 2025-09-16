"use client";

import { useEffect, useState } from "react";

function injectGA(id: string) {
  if (typeof window === "undefined") return;
  if (document.getElementById("ga4-script")) return;
  const s1 = document.createElement("script");
  s1.async = true;
  s1.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  s1.id = "ga4-script";
  document.head.appendChild(s1);

  const s2 = document.createElement("script");
  s2.id = "ga4-init-inline";
  s2.innerHTML = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);} 
    gtag('js', new Date());
    gtag('config', '${id}', { anonymize_ip: true });
  `;
  document.head.appendChild(s2);
}

export default function GAKeyForm() {
  const [gaId, setGaId] = useState("");
  const [saved, setSaved] = useState<string | null>(null);

  useEffect(() => {
    const fromEnv = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "";
    const fromStorage =
      typeof window !== "undefined"
        ? localStorage.getItem("ga_measurement_id")
        : null;
    const active = fromStorage || fromEnv;
    if (active) {
      setSaved(active);
      if (!fromEnv && fromStorage) {
        injectGA(fromStorage);
      }
    }
  }, []);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!gaId) return;
    localStorage.setItem("ga_measurement_id", gaId);
    setSaved(gaId);
    injectGA(gaId);
  }

  function handleClear() {
    localStorage.removeItem("ga_measurement_id");
    setSaved(null);
  }

  return (
    <div className="max-w-xl rounded-md border border-neutral-200 p-4 dark:border-neutral-800">
      <h2 className="mb-2 text-lg font-medium">Configurar sua chave GA4</h2>
      <p className="mb-3 text-sm text-neutral-600">
        Informe seu Measurement ID (formato G-XXXXXXXXXX). Se já estiver no
        .env, não é necessário.
      </p>
      <form onSubmit={handleSave} className="flex items-center gap-2">
        <input
          type="text"
          placeholder="G-XXXXXXXXXX"
          value={gaId}
          onChange={(e) => setGaId(e.target.value.trim())}
          className="flex-1 rounded-md border border-neutral-300 bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-400 dark:border-neutral-700"
        />
        <button
          type="submit"
          className="rounded-md bg-black px-3 py-2 text-sm text-white hover:opacity-90 dark:bg-white dark:text-black"
        >
          Salvar
        </button>
        <button
          type="button"
          onClick={handleClear}
          className="rounded-md border border-neutral-300 px-3 py-2 text-sm hover:bg-neutral-50 dark:border-neutral-700 dark:hover:bg-neutral-800"
        >
          Limpar
        </button>
      </form>
      {saved ? (
        <p className="mt-3 text-xs text-neutral-500">Ativo: {saved}</p>
      ) : (
        <p className="mt-3 text-xs text-neutral-500">
          Nenhum Measurement ID ativo.
        </p>
      )}
    </div>
  );
}
