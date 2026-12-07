import { Content, isFilled } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { RichText } from "@/components/RichText";
import { GuideCard } from "@/components/GuideCard";
import { getGuides } from "@/lib/queries";

export type GuideGridProps = SliceComponentProps<Content.GuideGridSlice>;

const GuideGrid = async ({ slice }: GuideGridProps) => {
  const guides = await getGuides(slice.primary.topic);
  if (guides.length === 0) return null;

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="mx-auto mt-20 max-w-6xl px-4 md:px-6"
    >
      {isFilled.richText(slice.primary.heading) && <RichText field={slice.primary.heading} />}
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {guides.map((g) => (
          <GuideCard key={g.id} guide={g} />
        ))}
      </div>
    </section>
  );
};

export default GuideGrid;
