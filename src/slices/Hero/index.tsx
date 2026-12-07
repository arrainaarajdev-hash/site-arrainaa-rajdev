import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";
import { RichText } from "@/components/RichText";

export type HeroProps = SliceComponentProps<Content.HeroSlice>;

const Hero: FC<HeroProps> = ({ slice }) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative overflow-hidden border-b-2 border-ink"
    >
      {/* Decorative colour blobs, one per pillar */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -right-20 h-72 w-72 rounded-full bg-sun/60 blur-3xl" />
        <div className="absolute top-40 -left-24 h-64 w-64 rounded-full bg-pink/40 blur-3xl" />
        <div className="absolute -bottom-24 right-1/3 h-64 w-64 rounded-full bg-teal/30 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-32">
        {slice.primary.eyebrow && (
          <p className="mb-6 inline-block -rotate-2 rounded-full border-2 border-ink bg-white px-4 py-1.5 text-sm font-bold tracking-wide uppercase shadow-[3px_3px_0_0_var(--ink)]">
            {slice.primary.eyebrow}
          </p>
        )}
        <div className="max-w-4xl">
          <RichText field={slice.primary.heading} />
        </div>
        {isFilled.richText(slice.primary.subheading) && (
          <div className="text-ink/80 mt-8 max-w-2xl [&_p]:text-xl md:[&_p]:text-2xl">
            <RichText field={slice.primary.subheading} />
          </div>
        )}
        {isFilled.link(slice.primary.button) && (
          <PrismicNextLink
            field={slice.primary.button}
            className="mt-10 inline-block rounded-full border-2 border-ink bg-coral px-7 py-3.5 text-lg font-semibold text-white shadow-[5px_5px_0_0_var(--ink)] transition hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_var(--ink)]"
          />
        )}
      </div>
    </section>
  );
};

export default Hero;
