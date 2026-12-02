import { SliceZone } from "@prismicio/react";
import { createClient } from "@/prismicio";
import { components } from "@/slices";

export default async function Page({ params }: PageProps<"/pillar/[uid]">) {
	const { uid } = await params;
	const client = createClient();
	const page = await client.getByUID("pillar", uid);

	return <SliceZone slices={page.data.slices} components={components} />;
}