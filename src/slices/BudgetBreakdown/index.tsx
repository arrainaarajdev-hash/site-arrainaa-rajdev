import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { RichText } from "@/components/RichText";
import { euro } from "@/lib/labels";

export type BudgetBreakdownProps = SliceComponentProps<Content.BudgetBreakdownSlice>;

const BudgetBreakdown: FC<BudgetBreakdownProps> = ({ slice }) => {
  const rows = slice.primary.rows;
  const total = (key: "shoestring" | "comfortable") =>
    rows.reduce((sum, r) => sum + (r[key] ?? 0), 0);

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="mx-auto mt-16 max-w-3xl px-4 md:px-6"
    >
      {isFilled.richText(slice.primary.heading) && <RichText field={slice.primary.heading} />}
      <div className="mt-6 overflow-hidden rounded-3xl border-2 border-ink bg-white">
        <table className="w-full text-left">
          <caption className="sr-only">Daily budget in euros</caption>
          <thead className="bg-sky text-sm tracking-wide uppercase">
            <tr>
              <th scope="col" className="px-5 py-3">Per day</th>
              <th scope="col" className="px-5 py-3 text-right">🎒 Shoestring</th>
              <th scope="col" className="px-5 py-3 text-right">🛏️ Comfortable</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-ink/10">
                <th scope="row" className="px-5 py-3 font-medium">{r.item}</th>
                <td className="px-5 py-3 text-right tabular-nums">{euro(r.shoestring)}</td>
                <td className="px-5 py-3 text-right tabular-nums">{euro(r.comfortable)}</td>
              </tr>
            ))}
          </tbody>
          {rows.length > 1 && (
            <tfoot className="border-t-2 border-ink bg-cream font-bold">
              <tr>
                <th scope="row" className="px-5 py-3">Total per day</th>
                <td className="px-5 py-3 text-right text-lg tabular-nums">≈ {euro(total("shoestring"))}</td>
                <td className="px-5 py-3 text-right text-lg tabular-nums">≈ {euro(total("comfortable"))}</td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>
      {isFilled.richText(slice.primary.note) && (
        <div className="mt-4 text-ink/65 [&_p]:text-sm">
          <RichText field={slice.primary.note} />
        </div>
      )}
    </section>
  );
};

export default BudgetBreakdown;
