import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { RichText } from "@/components/RichText";

export type SafetyChecklistProps = SliceComponentProps<Content.SafetyChecklistSlice>;

const SafetyChecklist: FC<SafetyChecklistProps> = ({ slice }) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="mx-auto mt-16 max-w-3xl px-4 md:px-6"
    >
      {isFilled.richText(slice.primary.heading) && <RichText field={slice.primary.heading} />}
      <ul className="mt-6 space-y-3">
        {slice.primary.tips.map((t, i) => (
          <li key={i} className="flex gap-4 rounded-2xl border-2 border-ink bg-white p-5">
            <span
              aria-hidden
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal font-bold text-white"
            >
              ✓
            </span>
            <span>
              <span className="block text-lg font-semibold">{t.tip}</span>
              {t.detail && <span className="mt-1 block leading-relaxed text-ink/75">{t.detail}</span>}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default SafetyChecklist;
