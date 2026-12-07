import { Content, isFilled } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { RichText } from "@/components/RichText";
import { HostelCard } from "@/components/HostelCard";
import { getHostels } from "@/lib/queries";

export type HostelPicksProps = SliceComponentProps<
  Content.HostelPicksSlice,
  { destinationId?: string }
>;

const HostelPicks = async ({ slice, context }: HostelPicksProps) => {
  const destinationId = isFilled.contentRelationship(slice.primary.destination)
    ? slice.primary.destination.id
    : context?.destinationId;
  const hostels = await getHostels(destinationId);
  if (hostels.length === 0) return null;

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
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {hostels.map((h) => (
          <HostelCard key={h.id} hostel={h} />
        ))}
      </div>
      <p className="mt-4 text-sm text-ink/55">
        *Prices are rough starting points and change by season. Check the latest price before you book.
      </p>
    </section>
  );
};

export default HostelPicks;
