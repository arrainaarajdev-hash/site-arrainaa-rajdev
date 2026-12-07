import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { RichText } from "@/components/RichText";

export type LeoSaysProps = SliceComponentProps<Content.LeoSaysSlice>;

const moods: Record<string, { emoji: string; label: string }> = {
  sleepy: { emoji: "😴", label: "Leo, mid-nap" },
  sassy: { emoji: "😼", label: "Leo, unimpressed" },
  hungry: { emoji: "😿", label: "Leo, starving (he just ate)" },
  wise: { emoji: "🐈", label: "Leo, philosopher" },
};

const LeoSays: FC<LeoSaysProps> = ({ slice }) => {
  const mood = moods[slice.primary.mood ?? "wise"] ?? moods.wise;

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="mx-auto mt-16 max-w-3xl px-4 md:px-6"
    >
      <div className="flex items-start gap-4 md:gap-6">
        <div
          aria-hidden
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-pink text-4xl shadow-[3px_3px_0_0_var(--ink)] md:h-20 md:w-20 md:text-5xl"
        >
          {mood.emoji}
        </div>
        <div className="relative flex-1 rounded-3xl rounded-tl-md border-2 border-ink bg-white p-6 shadow-[5px_5px_0_0_var(--ink)]">
          <p className="mb-2 text-sm font-bold tracking-wide text-pink uppercase">
            🐾 Leo says · {mood.label}
          </p>
          <div className="font-display [&_p]:text-xl md:[&_p]:text-2xl">
            <RichText field={slice.primary.quote} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeoSays;
