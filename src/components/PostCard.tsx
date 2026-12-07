import Link from "next/link";
import { asText, isFilled, type Content } from "@prismicio/client";
import { PrismicNextImage } from "@prismicio/next";
import { PillarBadge } from "./PillarBadge";
import { themeStyle } from "@/lib/themes";
import { formatDate } from "@/lib/format";

export function PostCard({ post }: { post: Content.BlogPostDocument }) {
  const pillar = post.data.pillar;
  const theme =
    isFilled.contentRelationship(pillar) && pillar.data
      ? pillar.data.theme
      : undefined;

  return (
    <article
      style={themeStyle(theme)}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border-2 border-ink bg-white shadow-[6px_6px_0_0_var(--ink)] transition hover:-translate-y-1 hover:shadow-[10px_10px_0_0_var(--accent)]"
    >
      {isFilled.image(post.data.featured_image) ? (
        <PrismicNextImage
          field={post.data.featured_image}
          className="aspect-[16/9] w-full object-cover"
          fallbackAlt=""
        />
      ) : (
        <div className="h-3 w-full bg-[var(--accent)]" aria-hidden />
      )}
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="relative z-10">
          <PillarBadge pillar={pillar} />
        </div>
        <h3 className="font-display text-2xl leading-snug font-semibold">
          <Link
            href={`/blog/${post.uid}`}
            className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-[var(--accent)] group-hover:decoration-2 group-hover:underline-offset-4"
          >
            {asText(post.data.title)}
          </Link>
        </h3>
        {post.data.excerpt && (
          <p className="text-ink/75 leading-relaxed">{post.data.excerpt}</p>
        )}
        <p className="text-ink/60 mt-auto text-sm font-medium">
          {formatDate(post.data.publication_date ?? post.first_publication_date)}
          {post.data.reading_time ? ` · ${post.data.reading_time} min read` : ""}
        </p>
      </div>
    </article>
  );
}
