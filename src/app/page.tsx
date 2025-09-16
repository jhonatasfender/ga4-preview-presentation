import GAKeyForm from "./GAKeyForm";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="mb-6 text-3xl font-bold">GA4 Preview Presentation</h1>
      <p className="mb-6 text-neutral-600">
        Configure seu Measurement ID para habilitar o envio de eventos.
      </p>
      <GAKeyForm />
    </main>
  );
}
