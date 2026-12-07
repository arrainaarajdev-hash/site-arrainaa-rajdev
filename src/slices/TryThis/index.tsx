import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { RichText } from "@/components/RichText";

export type TryThisProps = SliceComponentProps<Content.TryThisSlice>;

const TryThis: FC<TryThisProps> = ({ slice }) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="mx-auto mt-14 max-w-3xl px-4 md:px-6"
    >
      <div className="relative rounded-3xl border-2 border-ink bg-[var(--tint,#FFF4CC)] p-7 shadow-[6px_6px_0_0_var(--ink)] md:p-9">
        <p className="absolute -top-4 left-6 rotate-[-3deg] rounded-full border-2 border-ink bg-[var(--accent,#F2B705)] px-4 py-1 text-sm font-bold tracking-wide text-[var(--on-accent,#1F1A17)] uppercase">
          ⚡ Try this
        </p>
        {slice.primary.title && (
          <h3 className="font-display mt-2 mb-4 text-2xl font-semibold md:text-3xl">
            {slice.primary.title}
          </h3>
        )}
        <RichText field={slice.primary.action} />
      </div>
    </section>
  );
};

export default TryThis;
