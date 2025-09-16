export interface RateProvider {
  setNext(next: RateProvider): RateProvider;
  tryGetUsdBrl(): Promise<number | undefined>;
}

abstract class BaseProvider implements RateProvider {
  private nextProvider: RateProvider | null = null;

  public setNext(next: RateProvider): RateProvider {
    this.nextProvider = next;
    return next;
  }

  protected get next(): RateProvider | null {
    return this.nextProvider;
  }

  protected isObject(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null;
  }

  protected toNumber(value: unknown): number | undefined {
    if (typeof value === "number" && Number.isFinite(value)) return value;
    if (typeof value === "string") {
      const n = Number(value);
      if (Number.isFinite(n)) return n;
    }
    return undefined;
  }

  protected getProp(value: unknown, key: string): unknown {
    if (!this.isObject(value)) return undefined;
    const obj = value as Record<string, unknown>;
    return obj[key];
  }

  public abstract tryGetUsdBrl(): Promise<number | undefined>;
}

export class ExchangeRateService {
  private readonly chain: RateProvider;

  public constructor() {
    const awesome = new AwesomeApiProvider();
    const frank = awesome.setNext(new FrankfurterProvider());
    frank.setNext(new ErApiProvider());
    this.chain = awesome;
  }

  public async getUsdBrlPurchase(options?: {
    simulateError?: boolean;
  }): Promise<number> {
    if (options?.simulateError) {
      throw new Error("Falha simulada ao buscar cotação.");
    }

    const value = await this.chain.tryGetUsdBrl();
    if (typeof value !== "number") {
      throw new Error("Não foi possível obter cotação em nenhuma fonte.");
    }
    return value;
  }
}

class AwesomeApiProvider extends BaseProvider {
  public async tryGetUsdBrl(): Promise<number | undefined> {
    try {
      const res = await fetch(
        "https://economia.awesomeapi.com.br/json/last/USD-BRL",
        {
          method: "GET",
          cache: "no-store",
        },
      );
      if (!res.ok) return this.next?.tryGetUsdBrl();
      const data = await res.json();
      const usdbRl = this.getProp(data, "USDBRL");
      if (this.isObject(usdbRl)) {
        const bid = this.toNumber(this.getProp(usdbRl, "bid"));
        if (bid !== undefined) return bid;
      }
      return this.next?.tryGetUsdBrl();
    } catch {
      return this.next?.tryGetUsdBrl();
    }
  }
}

class FrankfurterProvider extends BaseProvider {
  public async tryGetUsdBrl(): Promise<number | undefined> {
    try {
      const res = await fetch(
        "https://api.frankfurter.app/latest?from=USD&to=BRL",
        {
          method: "GET",
          cache: "no-store",
        },
      );
      if (!res.ok) return this.next?.tryGetUsdBrl();
      const data = await res.json();
      const rates = this.getProp(data, "rates");
      if (this.isObject(rates)) {
        const rate = this.toNumber(this.getProp(rates, "BRL"));
        if (rate !== undefined) return rate;
      }
      return this.next?.tryGetUsdBrl();
    } catch {
      return this.next?.tryGetUsdBrl();
    }
  }
}

class ErApiProvider extends BaseProvider {
  public async tryGetUsdBrl(): Promise<number | undefined> {
    try {
      const res = await fetch("https://open.er-api.com/v6/latest/USD", {
        method: "GET",
        cache: "no-store",
      });
      if (!res.ok) return this.next?.tryGetUsdBrl();
      const data = await res.json();
      const rates = this.getProp(data, "rates");
      if (this.isObject(rates)) {
        const rate = this.toNumber(this.getProp(rates, "BRL"));
        if (rate !== undefined) return rate;
      }
      return this.next?.tryGetUsdBrl();
    } catch {
      return this.next?.tryGetUsdBrl();
    }
  }
}
