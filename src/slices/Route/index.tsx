import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { RichText } from "@/components/RichText";

export type RouteProps = SliceComponentProps<Content.RouteSlice>;

const Route: FC<RouteProps> = ({ slice }) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="mx-auto mt-16 max-w-3xl px-4 md:px-6"
    >
      {isFilled.richText(slice.primary.heading) && <RichText field={slice.primary.heading} />}
      {isFilled.richText(slice.primary.intro) && (
        <div className="text-ink/75">
          <RichText field={slice.primary.intro} />
        </div>
      )}
      <ol className="relative mt-8 space-y-6 border-l-4 border-dashed border-coral/40 pl-8">
        {slice.primary.stops.map((s, i) => (
          <li key={i} className="relative">
            <span
              aria-hidden
              className="absolute top-0.5 -left-[2.85rem] flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink bg-coral text-sm font-bold text-white"
            >
              {i + 1}
            </span>
            <p className="flex flex-wrap items-baseline gap-x-3">
              <span className="font-display text-2xl font-semibold">{s.place}</span>
              {s.days && <span className="text-sm font-bold text-coral uppercase">{s.days}</span>}
            </p>
            {s.highlight && <p className="mt-1 leading-relaxed text-ink/75">{s.highlight}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Route;
