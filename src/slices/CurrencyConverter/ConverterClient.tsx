"use client";

import { useState } from "react";
import { CURRENCIES, type CurrencyCode } from "@/lib/rates";

type Props = {
  rates: Record<CurrencyCode, number>;
  defaultLocal: CurrencyCode;
  examples: { label: string; euros: number }[];
};

const codes = Object.keys(CURRENCIES) as CurrencyCode[];

function format(value: number, code: CurrencyCode) {
  const c = CURRENCIES[code];
  const decimals = value >= 1000 ? 0 : c.decimals;
  return `${c.symbol}${value.toLocaleString("en-GB", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
}

export function ConverterClient({ rates, defaultLocal, examples }: Props) {
  const [amount, setAmount] = useState("100");
  const [from, setFrom] = useState<CurrencyCode>("EUR");
  const [to, setTo] = useState<CurrencyCode>(defaultLocal);

  const n = Number(amount.replace(",", "."));
  const valid = amount.trim() !== "" && Number.isFinite(n) && n >= 0;
  const result = valid ? (n / rates[from]) * rates[to] : null;
  const local = to === "EUR" ? (from === "EUR" ? defaultLocal : from) : to;

  const select = (value: CurrencyCode, onChange: (c: CurrencyCode) => void, label: string) => (
    <label className="block">
      <span className="mb-2 block text-sm font-bold tracking-wide uppercase">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as CurrencyCode)}
        className="w-full rounded-xl border-2 border-ink bg-cream px-3 py-3 text-lg font-semibold"
      >
        {codes.map((c) => (
          <option key={c} value={c}>
            {CURRENCIES[c].flag} {c}: {CURRENCIES[c].name}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <div className="rounded-[2rem] border-2 border-ink bg-white p-5 shadow-[8px_8px_0_0_var(--ink)] md:p-8">
      <div className="grid items-end gap-4 md:grid-cols-[1fr_1.4fr_auto_1.4fr]">
        <label className="block">
          <span className="mb-2 block text-sm font-bold tracking-wide uppercase">Amount</span>
          <input
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full rounded-xl border-2 border-ink bg-cream px-4 py-3 text-lg font-semibold tabular-nums"
            aria-label="Amount to convert"
          />
        </label>
        {select(from, setFrom, "From")}
        <button
          type="button"
          onClick={() => {
            setFrom(to);
            setTo(from);
          }}
          className="h-[52px] rounded-xl border-2 border-ink bg-sky px-4 text-xl font-bold transition hover:bg-sun"
          aria-label="Swap currencies"
          title="Swap currencies"
        >
          ⇄
        </button>
        {select(to, setTo, "To")}
      </div>

      <p className="mt-6 rounded-2xl bg-cream px-5 py-4 text-center" aria-live="polite">
        {result != null ? (
          <>
            <span className="text-ink/70">{format(n, from)} =</span>{" "}
            <span className="font-display text-3xl font-semibold md:text-4xl">{format(result, to)}</span>
          </>
        ) : (
          <span className="text-ink/60">Enter an amount to convert</span>
        )}
      </p>

      {examples.length > 0 && local !== "EUR" && (
        <div className="mt-6">
          <p className="mb-3 text-sm font-bold tracking-wide uppercase">
            What things cost in {CURRENCIES[local].name}
          </p>
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {examples.map((ex, i) => (
              <li key={i} className="flex items-baseline justify-between gap-3 rounded-xl border-2 border-ink/10 px-4 py-2.5">
                <span className="text-ink/80">{ex.label}</span>
                <span className="text-right font-semibold whitespace-nowrap tabular-nums">
                  {format(ex.euros, "EUR")} ≈ {format(ex.euros * rates[local], local)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
