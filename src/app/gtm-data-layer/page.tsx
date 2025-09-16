import DataLayerDemo from "./DataLayerDemo";
import dynamic from "next/dynamic";
import Image from "next/image";

const CodeBlock = dynamic(() => import("@/components/CodeBlock"));

export default function GtmDataLayerPage() {
  const explicacao = `O Data Layer é um objeto (normalmente um array) global usado para centralizar dados e eventos do site.
Ferramentas como o Google Tag Manager leem desse Data Layer para acionar tags (por exemplo, enviar eventos ao GA4)
sem acoplar diretamente o código da aplicação às ferramentas de marketing/analytics.`;

  const exemploPush = `window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
  event: 'login_sucesso',
  user_id: 'user_12345',
  method: 'email_password',
  timestamp: Date.now(),
});`;

  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="mb-2 text-2xl font-semibold">7. GTM – Data Layer</h1>
      <section className="mt-4 space-y-4">
        <div>
          <h2 className="mb-1 text-lg font-medium">
            O que é e por que importa?
          </h2>
          <p className="text-neutral-600 whitespace-pre-line">{explicacao}</p>
        </div>

        <div>
          <h2 className="mb-1 text-lg font-medium">Exemplo de push manual</h2>
          <CodeBlock language="javascript" code={exemploPush} />
        </div>

        <div>
          <h2 className="mb-1 text-lg font-medium">Demo</h2>
          <DataLayerDemo />
        </div>
      </section>
      <div className="mt-8 space-y-4">
        <Image
          src="/gifs/Peek%202025-09-16%2003-30.gif"
          alt="GTM Data Layer - Preview do Tag Assistant"
          width={1200}
          height={675}
          unoptimized
          className="w-full max-w-3xl rounded-md border border-neutral-200 dark:border-neutral-800"
        />
        <Image
          src="/gifs/Peek%202025-09-16%2003-37.gif"
          alt="GA4 DebugView recebendo evento de login"
          width={1200}
          height={675}
          unoptimized
          className="w-full max-w-3xl rounded-md border border-neutral-200 dark:border-neutral-800"
        />
      </div>
    </main>
  );
}
