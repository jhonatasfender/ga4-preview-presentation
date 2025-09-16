import EnviarGAButton from "@/app/assincrono-apis/EnviarGAButton";
import { ExchangeRateService } from "@/app/assincrono-apis/exchange-rate";

type DolarCotacaoProps = {
  simularErro?: boolean;
};

export default async function DolarCotacao({
  simularErro = false,
}: DolarCotacaoProps): Promise<React.ReactElement> {
  let compra: number | null = null;
  let erro: string | null = null;
  try {
    const service = new ExchangeRateService();
    compra = await service.getUsdBrlPurchase({ simulateError: simularErro });
  } catch {
    erro = "Não foi possível obter a cotação agora. Tente novamente.";
  }

  return (
    <div className="space-y-3">
      {erro ? (
        <div className="rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-700 dark:border-red-700 dark:bg-red-950 dark:text-red-200">
          {erro}
        </div>
      ) : null}

      {compra != null ? (
        <div className="flex items-center justify-between rounded-md border border-neutral-200 p-3 text-sm dark:border-neutral-800">
          <span>Compra (USD → BRL): {compra}</span>
          <EnviarGAButton valor={compra} />
        </div>
      ) : null}
    </div>
  );
}
