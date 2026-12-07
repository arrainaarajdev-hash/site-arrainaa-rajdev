import type { Metadata } from "next";
import { DestinationCard } from "@/components/DestinationCard";
import { getDestinations } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Destinations",
  description: "Solo-friendly countries with when to go, what it costs and how safe it is.",
};

export default async function DestinationsIndex() {
  const destinations = await getDestinations();

  return (
    <div className="mx-auto max-w-6xl px-4 pt-16 md:px-6 md:pt-24">
      <h1 className="font-display text-5xl font-semibold tracking-tight md:text-7xl">Destinations</h1>
      <p className="mt-4 max-w-2xl text-xl text-ink/75">
        Solo-friendly countries, with when to go, what it costs, how safe it is and where to meet people.
      </p>
      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {destinations.map((d) => (
          <DestinationCard key={d.id} destination={d} />
        ))}
      </div>
      {destinations.length === 0 && <p className="mt-12 text-lg text-ink/60">Destinations are coming soon.</p>}
    </div>
  );
}
