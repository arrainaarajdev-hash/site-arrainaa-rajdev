import { Content, isFilled } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { RichText } from "@/components/RichText";
import { DestinationCard } from "@/components/DestinationCard";
import { getDestinations } from "@/lib/queries";

export type DestinationGridProps = SliceComponentProps<Content.DestinationGridSlice>;

const DestinationGrid = async ({ slice }: DestinationGridProps) => {
  const destinations = await getDestinations();
  if (destinations.length === 0) return null;

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="mx-auto mt-20 max-w-6xl px-4 md:px-6"
    >
      {isFilled.richText(slice.primary.heading) && <RichText field={slice.primary.heading} />}
      {isFilled.richText(slice.primary.intro) && (
        <div className="max-w-2xl text-ink/75">
          <RichText field={slice.primary.intro} />
        </div>
      )}
      <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {destinations.map((d) => (
          <DestinationCard key={d.id} destination={d} />
        ))}
      </div>
    </section>
  );
};

export default DestinationGrid;
