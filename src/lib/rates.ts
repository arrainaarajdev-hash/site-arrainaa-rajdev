export const CURRENCIES = {
  EUR: { name: "Euro", symbol: "€", flag: "🇪🇺", decimals: 2 },
  THB: { name: "Thai baht", symbol: "฿", flag: "🇹🇭", decimals: 0 },
  VND: { name: "Vietnamese dong", symbol: "₫", flag: "🇻🇳", decimals: 0 },
  IDR: { name: "Indonesian rupiah", symbol: "Rp", flag: "🇮🇩", decimals: 0 },
  GBP: { name: "British pound", symbol: "£", flag: "🇬🇧", decimals: 2 },
  USD: { name: "US dollar", symbol: "$", flag: "🇺🇸", decimals: 2 },
} as const;

export type CurrencyCode = keyof typeof CURRENCIES;

export type Rates = {
  /** Units of each currency per 1 EUR */
  rates: Record<CurrencyCode, number>;
  updated: string;
};

const RATES_URL = process.env.FX_RATES_URL || "https://open.er-api.com/v6/latest/EUR";

/** Daily exchange rates with EUR as the base. Returns null if unavailable. */
export async function getRates(): Promise<Rates | null> {
  try {
    const res = await fetch(RATES_URL, { next: { revalidate: 60 * 60 * 12 } });
    if (!res.ok) return null;
    const data = await res.json();
    if (data.result !== "success" || !data.rates) return null;
    const rates = {} as Record<CurrencyCode, number>;
    for (const code of Object.keys(CURRENCIES) as CurrencyCode[]) {
      const value = code === "EUR" ? 1 : Number(data.rates[code]);
      if (!Number.isFinite(value) || value <= 0) return null;
      rates[code] = value;
    }
    return { rates, updated: data.time_last_update_utc ?? "" };
  } catch {
    return null;
  }
}
