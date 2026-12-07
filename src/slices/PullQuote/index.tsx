import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { RichText } from "@/components/RichText";

export type PullQuoteProps = SliceComponentProps<Content.PullQuoteSlice>;

const PullQuote: FC<PullQuoteProps> = ({ slice }) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="mx-auto mt-16 max-w-4xl px-4 md:px-6"
    >
      <figure className="border-l-8 border-[var(--accent,#FF5A3C)] pl-6 md:pl-10">
        <blockquote className="font-display text-3xl leading-tight font-semibold md:text-5xl [&_p]:text-3xl [&_p]:leading-tight md:[&_p]:text-5xl">
          <RichText field={slice.primary.quote} />
        </blockquote>
        {slice.primary.attribution && (
          <figcaption className="text-ink/70 mt-5 text-lg font-medium">
            — {slice.primary.attribution}
          </figcaption>
        )}
      </figure>
    </section>
  );
};

export default PullQuote;
