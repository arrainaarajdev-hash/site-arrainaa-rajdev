import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { asText } from "@prismicio/client";
import { SliceZone } from "@prismicio/react";
import { createClient } from "@/prismicio";
import { components } from "@/slices";
import { RichText } from "@/components/RichText";
import { PostCard } from "@/components/PostCard";
import { getPosts } from "@/lib/queries";
import { themeStyle } from "@/lib/themes";

type Params = { uid: string };

async function getPillar(uid: string) {
  const client = createClient();
  return client.getByUID("pillar", uid).catch(() => null);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { uid } = await params;
  const pillar = await getPillar(uid);
  if (!pillar) return {};
  return {
    title: pillar.data.meta_title || asText(pillar.data.name),
    description: pillar.data.meta_description || asText(pillar.data.description) || undefined,
  };
}

export default async function PillarPage({ params }: { params: Promise<Params> }) {
  const { uid } = await params;
  const pillar = await getPillar(uid);
  if (!pillar) notFound();

  const posts = await getPosts({ pillarId: pillar.id });

  return (
    <div style={themeStyle(pillar.data.theme)}>
      <header className="border-b-2 border-ink bg-[var(--accent)] text-[var(--on-accent)]">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
          <p className="mb-4 text-6xl md:text-7xl" aria-hidden>
            {pillar.data.emoji}
          </p>
          <RichText field={pillar.data.name} />
          <div className="mt-6 max-w-2xl text-xl [&_p]:text-xl">
            <RichText field={pillar.data.description} />
          </div>
        </div>
      </header>

      <SliceZone slices={pillar.data.slices} components={components} />

      <section className="mx-auto mt-16 max-w-6xl px-4 md:px-6">
        <h2 className="font-display mb-8 text-3xl font-semibold">
          Posts in {asText(pillar.data.name)}
        </h2>
        {posts.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-ink/60 text-lg">Posts are on their way.</p>
        )}
      </section>
    </div>
  );
}

export async function generateStaticParams() {
  const client = createClient();
  const pillars = await client.getAllByType("pillar").catch(() => []);
  return pillars.map((p) => ({ uid: p.uid }));
}
