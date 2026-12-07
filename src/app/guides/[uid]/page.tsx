import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { asText } from "@prismicio/client";
import { SliceZone } from "@prismicio/react";
import { createClient } from "@/prismicio";
import { components } from "@/slices";
import { RichText } from "@/components/RichText";
import { GuideCard } from "@/components/GuideCard";
import { getGuides } from "@/lib/queries";
import { TOPICS } from "@/lib/labels";

type Params = { uid: string };

async function getGuide(uid: string) {
  const client = createClient();
  return client.getByUID("guide", uid).catch(() => null);
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { uid } = await params;
  const g = await getGuide(uid);
  if (!g) return {};
  return {
    title: g.data.meta_title || asText(g.data.title),
    description: g.data.meta_description || g.data.excerpt || undefined,
  };
}

export default async function GuidePage({ params }: { params: Promise<Params> }) {
  const { uid } = await params;
  const guide = await getGuide(uid);
  if (!guide) notFound();
  const g = guide.data;
  const topic = TOPICS[g.topic ?? "planning"] ?? TOPICS.planning;
  const others = (await getGuides()).filter((o) => o.id !== guide.id).slice(0, 3);

  return (
    <article>
      <header className="border-b-2 border-ink bg-sun/25">
        <div className="mx-auto max-w-3xl px-4 pt-12 pb-12 md:px-6 md:pt-16">
          <Link href="/guides" className="text-sm font-semibold underline decoration-coral decoration-2 underline-offset-4">
            ← All guides
          </Link>
          <p className="mt-6 text-6xl" aria-hidden>
            {g.emoji || topic.emoji}
          </p>
          <p className="mt-4 text-sm font-bold tracking-widest text-coral uppercase">{topic.label}</p>
          <div className="mt-2">
            <RichText field={g.title} />
          </div>
          {g.excerpt && <p className="mt-5 text-xl leading-relaxed text-ink/80">{g.excerpt}</p>}
          {g.reading_time && <p className="mt-4 text-sm font-semibold text-ink/55">{g.reading_time} min read</p>}
        </div>
      </header>

      <SliceZone slices={g.slices} components={components} />

      {others.length > 0 && (
        <aside className="mx-auto mt-20 max-w-6xl px-4 md:px-6">
          <h2 className="font-display mb-8 text-3xl font-semibold">More solo guides</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {others.map((o) => (
              <GuideCard key={o.id} guide={o} />
            ))}
          </div>
        </aside>
      )}
    </article>
  );
}

export async function generateStaticParams() {
  const client = createClient();
  const docs = await client.getAllByType("guide").catch(() => []);
  return docs.map((d) => ({ uid: d.uid }));
}
