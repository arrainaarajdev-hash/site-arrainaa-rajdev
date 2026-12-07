import Link from "next/link";
import { asText, Content, isFilled } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { RichText } from "@/components/RichText";
import { getPillars } from "@/lib/queries";
import { themeStyle } from "@/lib/themes";

export type PillarGridProps = SliceComponentProps<Content.PillarGridSlice>;

const PillarGrid = async ({ slice }: PillarGridProps) => {
  const pillars = await getPillars().catch(() => []);
  if (pillars.length === 0) return null;

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="mx-auto mt-20 max-w-6xl px-4 md:px-6"
    >
      {isFilled.richText(slice.primary.heading) && (
        <RichText field={slice.primary.heading} />
      )}
      {isFilled.richText(slice.primary.intro) && (
        <div className="text-ink/75 max-w-2xl">
          <RichText field={slice.primary.intro} />
        </div>
      )}
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {pillars.map((pillar, i) => (
          <li key={pillar.id} style={themeStyle(pillar.data.theme)}>
            <Link
              href={`/pillars/${pillar.uid}`}
              className={`group flex h-full flex-col rounded-3xl border-2 border-ink bg-[var(--accent)] p-6 text-[var(--on-accent)] shadow-[5px_5px_0_0_var(--ink)] transition hover:-translate-y-1 hover:rotate-0 hover:shadow-[8px_8px_0_0_var(--ink)] ${
                i % 2 === 0 ? "lg:-rotate-1" : "lg:rotate-1"
              }`}
            >
              <span className="text-5xl" aria-hidden>
                {pillar.data.emoji}
              </span>
              <span className="font-display mt-4 text-2xl font-semibold">
                {asText(pillar.data.name)}
              </span>
              <span className="mt-2 text-sm leading-relaxed opacity-90">
                {asText(pillar.data.description)}
              </span>
              <span className="mt-auto pt-4 text-sm font-bold group-hover:underline">
                Explore →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default PillarGrid;
