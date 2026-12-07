import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { asText, isFilled } from "@prismicio/client";
import { SliceZone } from "@prismicio/react";
import { createClient } from "@/prismicio";
import { components } from "@/slices";
import { RichText } from "@/components/RichText";

type Params = { uid: string };

async function getPage(uid: string) {
  const client = createClient();
  return client.getByUID("page", uid).catch(() => null);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { uid } = await params;
  const page = await getPage(uid);
  if (!page) return {};
  return {
    title: page.data.meta_title || asText(page.data.title),
    description: page.data.meta_description || undefined,
    openGraph: page.data.meta_image?.url
      ? { images: [{ url: page.data.meta_image.url }] }
      : undefined,
  };
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { uid } = await params;
  const page = await getPage(uid);
  if (!page) notFound();

  // Pages that start with a Hero use it as their header; otherwise show the title.
  const startsWithHero = page.data.slices[0]?.slice_type === "hero";

  return (
    <>
      {!startsWithHero && isFilled.richText(page.data.title) && (
        <div className="mx-auto max-w-6xl px-4 pt-16 pb-4 md:px-6 md:pt-24">
          <RichText field={page.data.title} />
        </div>
      )}
      <SliceZone slices={page.data.slices} components={components} />
    </>
  );
}

export async function generateStaticParams() {
  const client = createClient();
  const pages = await client.getAllByType("page").catch(() => []);
  return pages.map((page) => ({ uid: page.uid }));
}
