"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { MONTHS, RATINGS, type Rating } from "@/lib/labels";

export type FinderDestination = {
  uid: string;
  name: string;
  flag: string;
  summary: string;
  shoestring: number | null;
  comfortable: number | null;
  seasons: Record<string, { rating: Rating; note: string | null }>;
};

const BUDGETS = [
  { id: "any", label: "Any budget", max: Infinity },
  { id: "30", label: "Up to €30/day", max: 30 },
  { id: "45", label: "Up to €45/day", max: 45 },
  { id: "70", label: "Up to €70/day", max: 70 },
];

const order: Record<Rating, number> = { great: 0, good: 1, avoid: 2 };

export function TripFinderClient({ destinations }: { destinations: FinderDestination[] }) {
  const [month, setMonth] = useState<string>(() => MONTHS[new Date().getMonth()].id);
  const [budget, setBudget] = useState("any");

  const max = BUDGETS.find((b) => b.id === budget)?.max ?? Infinity;
  const monthLabel = MONTHS.find((m) => m.id === month)?.long;

  const results = useMemo(
    () =>
      destinations
        .map((d) => ({ ...d, season: d.seasons[month] }))
        .sort(
          (a, b) =>
            order[a.season?.rating ?? "avoid"] - order[b.season?.rating ?? "avoid"] ||
            (a.shoestring ?? 0) - (b.shoestring ?? 0),
        ),
    [destinations, month],
  );

  return (
    <div className="rounded-[2rem] border-2 border-ink bg-white p-5 shadow-[8px_8px_0_0_var(--ink)] md:p-8">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-bold tracking-wide uppercase">
            🗓️ When do you want to go?
          </span>
          <select
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="w-full rounded-xl border-2 border-ink bg-cream px-4 py-3 text-lg font-semibold"
          >
            {MONTHS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.long}
              </option>
            ))}
          </select>
        </label>
        <fieldset>
          <legend className="mb-2 block text-sm font-bold tracking-wide uppercase">
            💶 Daily budget (shoestring)
          </legend>
          <div className="flex flex-wrap gap-2">
            {BUDGETS.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setBudget(b.id)}
                aria-pressed={budget === b.id}
                className={`rounded-full border-2 border-ink px-4 py-2 font-semibold transition ${
                  budget === b.id ? "bg-ink text-cream" : "bg-cream hover:bg-sky"
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <ul className="mt-8 grid gap-4 md:grid-cols-3" aria-live="polite">
        {results.map((d) => {
          const fits = (d.shoestring ?? 0) <= max;
          const r = d.season ? RATINGS[d.season.rating] : null;
          const dim = !fits || d.season?.rating === "avoid";
          return (
            <li key={d.uid}>
              <Link
                href={`/destinations/${d.uid}`}
                className={`flex h-full flex-col rounded-2xl border-2 border-ink p-5 transition hover:-translate-y-1 hover:shadow-[5px_5px_0_0_var(--color-coral)] ${
                  dim ? "bg-cream opacity-60" : "bg-white"
                }`}
              >
                <span className="flex items-center justify-between">
                  <span className="text-4xl" aria-hidden>
                    {d.flag}
                  </span>
                  {r && (
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${r.className}`}>
                      {r.label}
                    </span>
                  )}
                </span>
                <span className="font-display mt-3 text-2xl font-semibold">{d.name}</span>
                {d.season?.note && (
                  <span className="mt-1 text-sm text-ink/75">
                    {monthLabel}: {d.season.note}
                  </span>
                )}
                <span className="mt-auto pt-4 text-sm font-semibold">
                  {d.shoestring != null && `From €${d.shoestring}/day`}
                  {!fits && <span className="ml-2 text-coral">· over budget</span>}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 text-sm text-ink/60">
        Budgets are rough daily averages for a solo traveller (bed, food, local transport, one
        activity). Always check current prices and your government&apos;s travel advice.
      </p>
    </div>
  );
}
