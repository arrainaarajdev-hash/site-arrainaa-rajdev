import type { Metadata } from "next";
import { GuideCard } from "@/components/GuideCard";
import { getGuides } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Solo travel guides",
  description: "Practical guides to staying safe, managing money and making friends when you travel solo.",
};

export default async function GuidesIndex() {
  const guides = await getGuides();

  return (
    <div className="mx-auto max-w-6xl px-4 pt-16 md:px-6 md:pt-24">
      <h1 className="font-display text-5xl font-semibold tracking-tight md:text-7xl">Solo travel guides</h1>
      <p className="mt-4 max-w-2xl text-xl text-ink/75">
        The practical stuff: staying safe, managing money and making friends on the road.
      </p>
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {guides.map((g) => (
          <GuideCard key={g.id} guide={g} />
        ))}
      </div>
      {guides.length === 0 && <p className="mt-12 text-lg text-ink/60">Guides are coming soon.</p>}
    </div>
  );
}
