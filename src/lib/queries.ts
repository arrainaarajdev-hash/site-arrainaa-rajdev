import { filter } from "@prismicio/client";
import { createClient } from "@/prismicio";

export async function getSettings() {
  const client = createClient();
  return client.getSingle("settings").catch(() => null);
}

type PostQuery = {
  pillarId?: string;
  featuredOnly?: boolean;
  limit?: number;
  excludeId?: string;
};

export async function getPosts({
  pillarId,
  featuredOnly,
  limit,
  excludeId,
}: PostQuery = {}) {
  const client = createClient();
  const filters = [];
  if (pillarId) filters.push(filter.at("my.blog_post.pillar", pillarId));
  if (featuredOnly) filters.push(filter.at("my.blog_post.featured", true));
  if (excludeId) filters.push(filter.not("document.id", excludeId));

  const posts = await client.getAllByType("blog_post", {
    filters,
    orderings: [
      { field: "my.blog_post.publication_date", direction: "desc" },
      { field: "document.first_publication_date", direction: "desc" },
    ],
    ...(limit ? { limit } : {}),
  });
  return posts;
}

export async function getPillars() {
  const client = createClient();
  return client.getAllByType("pillar", {
    orderings: [{ field: "document.first_publication_date", direction: "asc" }],
  });
}
