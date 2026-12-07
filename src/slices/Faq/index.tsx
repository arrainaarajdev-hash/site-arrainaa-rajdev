import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { RichText } from "@/components/RichText";

export type FaqProps = SliceComponentProps<Content.FaqSlice>;

const Faq: FC<FaqProps> = ({ slice }) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="mx-auto mt-16 max-w-3xl px-4 md:px-6"
    >
      {isFilled.richText(slice.primary.heading) && <RichText field={slice.primary.heading} />}
      <div className="mt-6 divide-y-2 divide-ink/10 rounded-3xl border-2 border-ink bg-white">
        {slice.primary.questions.map((q, i) => (
          <details key={i} className="group p-5 md:p-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">
              {q.question}
              <span aria-hidden className="text-2xl text-coral transition group-open:rotate-45">
                +
              </span>
            </summary>
            <div className="mt-3 text-ink/80">
              <RichText field={q.answer} />
            </div>
          </details>
        ))}
      </div>
    </section>
  );
};

export default Faq;
