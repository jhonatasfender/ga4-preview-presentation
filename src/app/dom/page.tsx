import Image from "next/image";
import { ShoppingCart, Star } from "lucide-react";
import { products } from "./products";
import { ClickCapture } from "./ClickCapture";

export default function DomPage() {
  return (
    <main className="mx-auto max-w-5xl p-8">
      <ClickCapture />
      <h1 className="mb-6 text-2xl font-semibold">1. Manipulação do DOM</h1>
      <p className="mb-8 text-neutral-300">
        Clique em &quot;Adicionar ao carrinho&quot; para ver o objeto no console
        com o ID, nome e a hora do clique.
      </p>

      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <article
            key={product.id}
            className="rounded-lg border border-neutral-800 bg-neutral-900 text-neutral-100 shadow-[0_2px_12px_rgba(0,0,0,0.25)]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-lg bg-neutral-800">
              <Image
                src={product.imagemUrl}
                alt={product.nome}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
                priority={false}
              />
            </div>
            <div className="flex flex-col gap-3 p-4">
              <header className="flex items-start justify-between gap-2">
                <h2 className="text-lg font-medium leading-tight">
                  {product.nome}
                </h2>
                <span className="inline-flex items-center gap-1 text-sm text-amber-400">
                  <Star size={16} className="fill-amber-400 text-amber-400" />
                  {product.avaliacao.toFixed(1)}
                </span>
              </header>
              <p className="text-base font-semibold">
                R$ {product.preco.toFixed(2)}
              </p>
              <div className="mt-1">
                <button
                  type="button"
                  className="adicionar-carrinho inline-flex w-full items-center justify-center gap-2 rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-neutral-900"
                  data-id={product.id}
                  data-nome={product.nome}
                >
                  <ShoppingCart size={18} />
                  Adicionar ao carrinho
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      <div className="mt-10">
        <div className="overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900 p-2">
          <div className="relative mx-auto max-w-4xl">
            <Image
              src="/gifs/Peek%202025-09-16%2001-48.gif"
              alt="Demonstração de cliques nos cards"
              width={1280}
              height={720}
              sizes="(min-width: 1024px) 768px, 100vw"
              className="h-auto w-full rounded-md"
              unoptimized
              priority={false}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
