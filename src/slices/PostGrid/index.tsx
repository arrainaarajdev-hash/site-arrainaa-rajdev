import { Content, isFilled } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import Link from "next/link";
import { RichText } from "@/components/RichText";
import { PostCard } from "@/components/PostCard";
import { getPosts } from "@/lib/queries";

export type PostGridProps = SliceComponentProps<Content.PostGridSlice>;

const PostGrid = async ({ slice }: PostGridProps) => {
  const posts = await getPosts({
    pillarId: isFilled.contentRelationship(slice.primary.pillar)
      ? slice.primary.pillar.id
      : undefined,
    featuredOnly: slice.primary.featured_only,
    limit: slice.primary.limit || 6,
  }).catch(() => []);

  if (posts.length === 0) return null;

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="mx-auto mt-20 max-w-6xl px-4 md:px-6"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        {isFilled.richText(slice.primary.heading) && (
          <RichText field={slice.primary.heading} />
        )}
        <Link
          href="/blog"
          className="font-semibold underline decoration-coral decoration-2 underline-offset-4"
        >
          See all posts →
        </Link>
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
};

export default PostGrid;
