import type { Metadata } from "next";
import Link from "next/link";
import { asText } from "@prismicio/client";
import { PostCard } from "@/components/PostCard";
import { getPillars, getPosts } from "@/lib/queries";
import { themeStyle } from "@/lib/themes";

export const metadata: Metadata = {
  title: "All posts",
  description: "Every story, lesson and bold move, newest first.",
};

export default async function BlogIndex() {
  const [posts, pillars] = await Promise.all([
    getPosts().catch(() => []),
    getPillars().catch(() => []),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 pt-16 md:px-6 md:pt-24">
      <h1 className="font-display text-5xl font-semibold tracking-tight md:text-7xl">
        All posts
      </h1>
      <p className="text-ink/75 mt-4 max-w-2xl text-xl">
        Every story, lesson and bold move, newest first.
      </p>

      {pillars.length > 0 && (
        <ul className="mt-8 flex flex-wrap gap-3" aria-label="Browse by pillar">
          {pillars.map((p) => (
            <li key={p.id}>
              <Link
                href={`/pillars/${p.uid}`}
                style={themeStyle(p.data.theme)}
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-[var(--tint)] px-4 py-1.5 font-semibold transition hover:bg-[var(--accent)] hover:text-[var(--on-accent)]"
              >
                <span aria-hidden>{p.data.emoji}</span> {asText(p.data.name)}
              </Link>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
      {posts.length === 0 && (
        <p className="text-ink/60 mt-12 text-lg">No posts yet. The first one is coming soon.</p>
      )}
    </div>
  );
}
