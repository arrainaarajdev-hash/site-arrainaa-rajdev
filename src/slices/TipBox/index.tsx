import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { RichText } from "@/components/RichText";

export type TipBoxProps = SliceComponentProps<Content.TipBoxSlice>;

const TipBox: FC<TipBoxProps> = ({ slice }) => {
  const warning = slice.primary.style === "warning";

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="mx-auto mt-14 max-w-3xl px-4 md:px-6"
    >
      <aside
        className={`relative rounded-3xl border-2 border-ink p-7 md:p-9 ${
          warning ? "bg-coral/10" : "bg-sun/20"
        }`}
      >
        <p
          className={`absolute -top-4 left-6 rounded-full border-2 border-ink px-4 py-1 text-sm font-bold tracking-wide uppercase ${
            warning ? "bg-coral text-white" : "bg-sun text-ink"
          }`}
        >
          {warning ? "⚠️ Heads up" : "💡 Solo tip"}
        </p>
        {slice.primary.title && (
          <h3 className="font-display mt-2 mb-3 text-2xl font-semibold">{slice.primary.title}</h3>
        )}
        <RichText field={slice.primary.content} />
      </aside>
    </section>
  );
};

export default TipBox;
