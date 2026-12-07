import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { asText } from "@prismicio/client";
import { SliceZone } from "@prismicio/react";
import { createClient } from "@/prismicio";
import { components } from "@/slices";
import { RichText } from "@/components/RichText";
import { SeasonStrip } from "@/components/SeasonStrip";
import { SAFETY, euro } from "@/lib/labels";

type Params = { uid: string };

async function getDestination(uid: string) {
  const client = createClient();
  return client.getByUID("destination", uid).catch(() => null);
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { uid } = await params;
  const d = await getDestination(uid);
  if (!d) return {};
  return {
    title: d.data.meta_title || `Solo travel in ${asText(d.data.name)}`,
    description: d.data.meta_description || d.data.summary || undefined,
    openGraph: d.data.meta_image?.url ? { images: [{ url: d.data.meta_image.url }] } : undefined,
  };
}

export default async function DestinationPage({ params }: { params: Promise<Params> }) {
  const { uid } = await params;
  const destination = await getDestination(uid);
  if (!destination) notFound();
  const d = destination.data;
  const safety = SAFETY[d.safety_level ?? "safe"] ?? SAFETY.safe;

  const facts = [
    {
      label: "Daily budget",
      value:
        d.budget_shoestring != null
          ? `${euro(d.budget_shoestring)}–${euro(d.budget_comfortable)}`
          : null,
      hint: "shoestring to comfortable",
    },
    { label: "Safety", value: `${safety.emoji} ${safety.label}`, hint: null },
    {
      label: "Meeting people",
      value: d.social_score ? "★".repeat(d.social_score) + "☆".repeat(Math.max(0, 5 - d.social_score)) : null,
      hint: "how easy it is solo",
    },
    { label: "Emergency", value: d.emergency_number, hint: null },
  ].filter((f) => f.value);

  return (
    <article>
      <header className="border-b-2 border-ink bg-sky">
        <div className="mx-auto max-w-6xl px-4 pt-12 pb-14 md:px-6 md:pt-16">
          <Link href="/destinations" className="text-sm font-semibold underline decoration-coral decoration-2 underline-offset-4">
            ← All destinations
          </Link>
          <p className="mt-6 text-6xl md:text-7xl" aria-hidden>
            {d.flag}
          </p>
          <div className="mt-2">
            <RichText field={d.name} />
          </div>
          {d.summary && <p className="mt-4 max-w-2xl text-xl leading-relaxed text-ink/80 md:text-2xl">{d.summary}</p>}

          <dl className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="rounded-2xl border-2 border-ink bg-white p-4">
                <dt className="text-xs font-bold tracking-wider text-ink/60 uppercase">{f.label}</dt>
                <dd className="mt-1 text-lg font-semibold">{f.value}</dd>
                {f.hint && <dd className="text-xs text-ink/55">{f.hint}</dd>}
              </div>
            ))}
          </dl>
          {d.visa_note && (
            <p className="mt-4 text-sm text-ink/70">
              <strong>Visa:</strong> {d.visa_note}
            </p>
          )}
        </div>
      </header>

      {d.seasons.length > 0 && (
        <section className="mx-auto mt-14 max-w-6xl px-4 md:px-6">
          <h2 className="font-display mb-6 text-3xl font-semibold md:text-4xl">When to go</h2>
          <SeasonStrip seasons={d.seasons} />
        </section>
      )}

      <SliceZone slices={d.slices} components={components} context={{ destinationId: destination.id }} />
    </article>
  );
}

export async function generateStaticParams() {
  const client = createClient();
  const docs = await client.getAllByType("destination").catch(() => []);
  return docs.map((d) => ({ uid: d.uid }));
}
