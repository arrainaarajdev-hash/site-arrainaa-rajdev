import { asText, Content, isFilled } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { RichText } from "@/components/RichText";
import { getDestinations } from "@/lib/queries";
import { seasonMap } from "@/lib/labels";
import { TripFinderClient, type FinderDestination } from "./TripFinderClient";

export type TripFinderProps = SliceComponentProps<Content.TripFinderSlice>;

const TripFinder = async ({ slice }: TripFinderProps) => {
  const docs = await getDestinations();
  const destinations: FinderDestination[] = docs.map((d) => ({
    uid: d.uid,
    name: asText(d.data.name),
    flag: d.data.flag ?? "",
    summary: d.data.summary ?? "",
    shoestring: d.data.budget_shoestring,
    comfortable: d.data.budget_comfortable,
    seasons: Object.fromEntries(seasonMap(d.data.seasons)),
  }));

  return (
    <section
      id="trip-finder"
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="mx-auto mt-20 max-w-6xl scroll-mt-24 px-4 md:px-6"
    >
      {isFilled.richText(slice.primary.heading) && <RichText field={slice.primary.heading} />}
      {isFilled.richText(slice.primary.intro) && (
        <div className="mb-8 max-w-2xl text-ink/75">
          <RichText field={slice.primary.intro} />
        </div>
      )}
      <TripFinderClient destinations={destinations} />
    </section>
  );
};

export default TripFinder;
