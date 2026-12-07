import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SliceZone } from "@prismicio/react";
import { createClient } from "@/prismicio";
import { components } from "@/slices";

async function getHomepage() {
  const client = createClient();
  return client.getSingle("homepage").catch(() => null);
}

export async function generateMetadata(): Promise<Metadata> {
  const page = await getHomepage();
  if (!page) return {};
  return {
    title: page.data.meta_title ? { absolute: page.data.meta_title } : undefined,
    description: page.data.meta_description || undefined,
    openGraph: page.data.meta_image?.url
      ? { images: [{ url: page.data.meta_image.url }] }
      : undefined,
  };
}

export default async function Home() {
  const page = await getHomepage();
  if (!page) notFound();

  return <SliceZone slices={page.data.slices} components={components} />;
}
