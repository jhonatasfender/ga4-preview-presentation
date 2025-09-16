export function getActiveGAId(): string | undefined {
  if (typeof window !== "undefined") {
    const fromStorage =
      window.localStorage?.getItem("ga_measurement_id") || undefined;
    if (fromStorage) return fromStorage;
  }
  return process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || undefined;
}

type GAEventParams = Record<string, unknown>;

export function sendGAEvent(action: string, params: GAEventParams = {}): void {
  if (typeof window === "undefined") return;
  const activeId = getActiveGAId();
  if (!activeId) return;
  // @ts-expect-error gtag is injected by the GA script at runtime
  if (typeof window.gtag !== "function") return;
  // Avoid mutating the passed object
  const payload = { ...params } as GAEventParams;
  // @ts-expect-error gtag global
  window.gtag("event", action, payload);
}

export function pageview(url: string): void {
  if (typeof window === "undefined") return;
  const activeId = getActiveGAId();
  if (!activeId) return;
  // @ts-expect-error gtag is injected by the GA script at runtime
  if (typeof window.gtag !== "function") return;
  // @ts-expect-error gtag global
  window.gtag("config", activeId, { page_path: url });
}
