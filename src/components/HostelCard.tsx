import { isFilled, type Content } from "@prismicio/client";
import { PrismicNextLink } from "@prismicio/next";
import { RichText } from "./RichText";
import { VIBES, euro } from "@/lib/labels";

export function HostelCard({ hostel }: { hostel: Content.HostelDocument }) {
  const h = hostel.data;
  const vibe = VIBES[h.vibe ?? "social"] ?? VIBES.social;

  return (
    <article className="flex h-full flex-col rounded-3xl border-2 border-ink bg-white p-6">
      <div className="flex flex-wrap items-center gap-2 text-xs font-bold tracking-wide uppercase">
        <span className="rounded-full bg-sky px-2.5 py-1">📍 {h.city}</span>
        <span className="rounded-full bg-sun/30 px-2.5 py-1">
          {vibe.emoji} {vibe.label}
        </span>
        {h.private_rooms && (
          <span className="rounded-full bg-teal/15 px-2.5 py-1 text-teal">🔑 Private rooms</span>
        )}
      </div>
      <h3 className="font-display mt-4 text-2xl font-semibold">{h.name}</h3>
      {h.description && <p className="mt-2 leading-relaxed text-ink/75">{h.description}</p>}
      {isFilled.richText(h.highlights) && (
        <div className="mt-4 text-ink/85 [&_li]:text-base [&_ul]:mb-0">
          <RichText field={h.highlights} />
        </div>
      )}
      <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
        {h.private_from != null && (
          <p className="mr-auto text-sm text-ink/70">
            Private rooms from <strong className="text-lg text-ink">{euro(h.private_from)}</strong>
            <span className="text-ink/50">/night*</span>
          </p>
        )}
        {isFilled.link(h.website) && (
          <PrismicNextLink
            field={h.website}
            className="rounded-full border-2 border-ink px-4 py-2 text-sm font-semibold transition hover:bg-cream"
          >
            Website
          </PrismicNextLink>
        )}
        {isFilled.link(h.booking_link) && (
          <PrismicNextLink
            field={h.booking_link}
            className="rounded-full border-2 border-ink bg-coral px-4 py-2 text-sm font-semibold text-white shadow-[3px_3px_0_0_var(--ink)] transition hover:-translate-y-0.5"
          >
            Check prices →
          </PrismicNextLink>
        )}
      </div>
    </article>
  );
}
