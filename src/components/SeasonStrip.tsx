import { MONTHS, RATINGS, seasonMap } from "@/lib/labels";

type Props = {
  seasons: { month: string | null; rating: string | null; note: string | null }[];
  compact?: boolean;
  highlight?: string;
};

/** A 12-month strip showing when to go. */
export function SeasonStrip({ seasons, compact = false, highlight }: Props) {
  const map = seasonMap(seasons);

  if (compact) {
    return (
      <ol className="grid grid-cols-12 gap-0.5" aria-label="Best months to visit">
        {MONTHS.map((m) => {
          const s = map.get(m.id);
          const r = s ? RATINGS[s.rating] : null;
          return (
            <li key={m.id} className="flex flex-col items-center gap-1">
              <span
                className={`h-2.5 w-full rounded-full ${r ? r.dot : "bg-ink/10"} ${
                  highlight === m.id ? "ring-2 ring-ink ring-offset-1" : ""
                }`}
                title={`${m.long}: ${r ? r.label : "No data"}`}
              />
              <span className="text-[10px] font-semibold text-ink/50">{m.short[0]}</span>
              <span className="sr-only">
                {m.long}: {r ? r.label : "No data"}
              </span>
            </li>
          );
        })}
      </ol>
    );
  }

  return (
    <div>
      <ol className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12">
        {MONTHS.map((m) => {
          const s = map.get(m.id);
          const r = s ? RATINGS[s.rating] : null;
          return (
            <li
              key={m.id}
              className={`rounded-xl border-2 border-ink/10 p-2.5 text-center ${r ? r.className : "bg-white"}`}
            >
              <span className="block text-sm font-bold">{m.short}</span>
              {s?.note && <span className="mt-1 block text-[11px] leading-tight opacity-85">{s.note}</span>}
            </li>
          );
        })}
      </ol>
      <ul className="mt-4 flex flex-wrap gap-4 text-sm text-ink/70">
        {(Object.keys(RATINGS) as (keyof typeof RATINGS)[]).map((k) => (
          <li key={k} className="flex items-center gap-2">
            <span className={`h-3 w-3 rounded-full ${RATINGS[k].dot}`} aria-hidden />
            {RATINGS[k].label}
          </li>
        ))}
      </ul>
    </div>
  );
}
