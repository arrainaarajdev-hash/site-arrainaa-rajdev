import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { RichText } from "@/components/RichText";

export type BoldMovesProps = SliceComponentProps<Content.BoldMovesSlice>;

const BoldMoves: FC<BoldMovesProps> = ({ slice }) => {
  const done = slice.primary.moves.filter((m) => m.status === "done");
  const next = slice.primary.moves.filter((m) => m.status !== "done");

  const column = (
    title: string,
    items: Content.BoldMovesSliceDefaultPrimaryMovesItem[],
    isDone: boolean,
  ) => (
    <div>
      <h3 className="font-display mb-5 flex items-center gap-2 text-2xl font-semibold">
        <span aria-hidden>{isDone ? "✅" : "🚀"}</span> {title}
        <span className="text-ink/50 text-base font-normal">({items.length})</span>
      </h3>
      <ul className="space-y-4">
        {items.map((move, i) => (
          <li
            key={i}
            className={`rounded-2xl border-2 border-ink p-5 ${
              isDone ? "bg-white" : "border-dashed bg-cream"
            }`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-lg font-semibold">{move.move}</p>
              {move.when && (
                <span
                  className={`rounded-full px-3 py-0.5 text-xs font-bold tracking-wide uppercase ${
                    isDone ? "bg-teal text-white" : "bg-sun text-ink"
                  }`}
                >
                  {move.when}
                </span>
              )}
            </div>
            {isFilled.richText(move.story) && (
              <div className="text-ink/75 mt-2 [&_p]:text-base">
                <RichText field={move.story} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );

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
      <div className="mt-10 grid gap-10 md:grid-cols-2">
        {done.length > 0 && column("Done it", done, true)}
        {next.length > 0 && column("Doing it next", next, false)}
      </div>
    </section>
  );
};

export default BoldMoves;
