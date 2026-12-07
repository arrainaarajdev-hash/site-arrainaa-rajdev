import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";
import { RichText } from "@/components/RichText";

export type CallToActionProps = SliceComponentProps<Content.CallToActionSlice>;

const CallToAction: FC<CallToActionProps> = ({ slice }) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="mx-auto mt-20 max-w-6xl px-4 md:px-6"
    >
      <div className="rounded-[2rem] border-2 border-ink bg-navy px-6 py-12 text-center text-white shadow-[8px_8px_0_0_var(--color-coral)] md:px-12 md:py-16">
        <div className="mx-auto max-w-2xl">
          {isFilled.richText(slice.primary.heading) && (
            <RichText field={slice.primary.heading} />
          )}
          {isFilled.richText(slice.primary.text) && (
            <div className="mt-4 opacity-90 [&_p]:text-xl">
              <RichText field={slice.primary.text} />
            </div>
          )}
          {isFilled.link(slice.primary.button) && (
            <PrismicNextLink
              field={slice.primary.button}
              className="mt-8 inline-block rounded-full border-2 border-ink bg-sun px-7 py-3.5 text-lg font-semibold text-ink shadow-[4px_4px_0_0_var(--ink)] transition hover:-translate-y-0.5"
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
