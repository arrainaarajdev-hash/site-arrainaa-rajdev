import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { asText, isFilled } from "@prismicio/client";
import { SliceZone } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";
import { createClient } from "@/prismicio";
import { components } from "@/slices";
import { RichText } from "@/components/RichText";
import { PillarBadge } from "@/components/PillarBadge";
import { PostCard } from "@/components/PostCard";
import { getPosts } from "@/lib/queries";
import { formatDate } from "@/lib/format";
import { themeStyle } from "@/lib/themes";

type Params = { uid: string };

async function getPost(uid: string) {
  const client = createClient();
  return client.getByUID("blog_post", uid).catch(() => null);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { uid } = await params;
  const post = await getPost(uid);
  if (!post) return {};
  const image = post.data.meta_image?.url || post.data.featured_image?.url;
  return {
    title: post.data.meta_title || asText(post.data.title),
    description: post.data.meta_description || post.data.excerpt || undefined,
    openGraph: image ? { images: [{ url: image }] } : undefined,
  };
}

export default async function BlogPost({ params }: { params: Promise<Params> }) {
  const { uid } = await params;
  const post = await getPost(uid);
  if (!post) notFound();

  const pillar = post.data.pillar;
  const hasPillar = isFilled.contentRelationship(pillar);
  const theme = hasPillar && pillar.data ? pillar.data.theme : undefined;

  const related = await getPosts({
    pillarId: hasPillar ? pillar.id : undefined,
    excludeId: post.id,
    limit: 3,
  });

  return (
    <article style={themeStyle(theme)}>
      <header className="border-b-2 border-ink bg-[var(--tint)]">
        <div className="mx-auto max-w-3xl px-4 pt-14 pb-12 md:px-6 md:pt-20">
          <div className="mb-6">
            <PillarBadge pillar={pillar} />
          </div>
          <RichText field={post.data.title} />
          {post.data.excerpt && (
            <p className="text-ink/80 mt-6 text-xl leading-relaxed md:text-2xl">
              {post.data.excerpt}
            </p>
          )}
          <p className="text-ink/60 mt-6 text-sm font-semibold tracking-wide uppercase">
            {formatDate(post.data.publication_date ?? post.first_publication_date)}
            {post.data.reading_time ? ` · ${post.data.reading_time} min read` : ""}
          </p>
        </div>
      </header>

      {isFilled.image(post.data.featured_image) && (
        <div className="mx-auto mt-10 max-w-4xl px-4 md:px-6">
          <PrismicNextImage
            field={post.data.featured_image}
            className="w-full rounded-3xl border-2 border-ink"
            fallbackAlt=""
          />
        </div>
      )}

      <div className="post-body">
        <SliceZone slices={post.data.slices} components={components} />
      </div>

      {related.length > 0 && (
        <aside className="mx-auto mt-20 max-w-6xl px-4 md:px-6">
          <h2 className="font-display mb-8 text-3xl font-semibold">Keep reading</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {related.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        </aside>
      )}

      <div className="mx-auto mt-14 max-w-3xl px-4 md:px-6">
        <Link href="/blog" className="font-semibold underline decoration-[var(--accent)] decoration-2 underline-offset-4">
          ← All posts
        </Link>
      </div>
    </article>
  );
}

export async function generateStaticParams() {
  const client = createClient();
  const posts = await client.getAllByType("blog_post").catch(() => []);
  return posts.map((post) => ({ uid: post.uid }));
}
