import Link from "next/link";
import { asText, type Content } from "@prismicio/client";
import { SeasonStrip } from "./SeasonStrip";
import { SAFETY, euro } from "@/lib/labels";

export function DestinationCard({ destination }: { destination: Content.DestinationDocument }) {
  const d = destination.data;
  const safety = SAFETY[d.safety_level ?? "safe"] ?? SAFETY.safe;

  return (
    <article className="group relative flex h-full flex-col rounded-3xl border-2 border-ink bg-white p-6 shadow-[6px_6px_0_0_var(--ink)] transition hover:-translate-y-1 hover:shadow-[9px_9px_0_0_var(--color-coral)]">
      <div className="flex items-start justify-between gap-3">
        <span className="text-5xl" aria-hidden>
          {d.flag}
        </span>
        {d.budget_shoestring != null && (
          <span className="rounded-full bg-sky px-3 py-1 text-sm font-bold">
            from {euro(d.budget_shoestring)}/day
          </span>
        )}
      </div>
      <h3 className="font-display mt-4 text-3xl font-semibold">
        <Link href={`/destinations/${destination.uid}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-coral group-hover:decoration-2 group-hover:underline-offset-4">
          {asText(d.name)}
        </Link>
      </h3>
      {d.summary && <p className="mt-2 leading-relaxed text-ink/75">{d.summary}</p>}
      <div className="mt-5">
        <SeasonStrip seasons={d.seasons} compact />
      </div>
      <p className={`mt-5 inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold ${safety.className}`}>
        <span aria-hidden>{safety.emoji}</span> {safety.label}
      </p>
    </article>
  );
}
