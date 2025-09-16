import DolarCotacao from "./DolarCotacao";
import Image from "next/image";

export default function AssincronoApisPage({
  searchParams,
}: {
  searchParams?: { erro?: string };
}) {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="mb-2 text-2xl font-semibold">4. Assíncrono e APIs</h1>
      <p className="text-neutral-600">
        Buscar dados de uma API e usar o resultado para enviar eventos ao GA4.
      </p>
      <section className="mt-4 space-y-3">
        <div className="flex items-center gap-2 text-xs text-neutral-500">
          <span>Dica: adicione ?erro=1 na URL para simular erro via SSR.</span>
        </div>
        <DolarCotacao simularErro={Boolean(searchParams?.erro)} />
        <div className="mt-6">
          <Image
            src="/gifs/Peek%202025-09-16%2003-06.gif"
            alt="Demonstração de busca e envio para GA4"
            width={1200}
            height={675}
            unoptimized
            className="w-full max-w-3xl rounded-md border border-neutral-200 dark:border-neutral-800"
          />
        </div>
      </section>
    </main>
  );
}
