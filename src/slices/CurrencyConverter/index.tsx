import { Content, isFilled } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { RichText } from "@/components/RichText";
import { getRates, type CurrencyCode } from "@/lib/rates";
import { ConverterClient } from "./ConverterClient";

export type CurrencyConverterProps = SliceComponentProps<Content.CurrencyConverterSlice>;

const CurrencyConverter = async ({ slice }: CurrencyConverterProps) => {
  const data = await getRates();
  const examples = slice.primary.examples
    .filter((e) => e.label && e.euros != null)
    .map((e) => ({ label: e.label as string, euros: e.euros as number }));

  return (
    <section
      id="currency-converter"
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="mx-auto mt-16 max-w-4xl scroll-mt-24 px-4 md:px-6"
    >
      {isFilled.richText(slice.primary.heading) && <RichText field={slice.primary.heading} />}
      {isFilled.richText(slice.primary.intro) && (
        <div className="mb-6 max-w-2xl text-ink/75">
          <RichText field={slice.primary.intro} />
        </div>
      )}
      {data ? (
        <>
          <ConverterClient
            rates={data.rates}
            defaultLocal={(slice.primary.default_currency ?? "THB") as CurrencyCode}
            examples={examples}
          />
          <p className="mt-3 text-sm text-ink/55">
            Mid-market rates{data.updated ? `, updated ${new Date(data.updated).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}` : ""}.
            Your bank or exchange counter will give a slightly worse rate.{" "}
            <a href="https://www.exchangerate-api.com" className="underline" target="_blank" rel="noopener noreferrer">
              Rates by Exchange Rate API
            </a>
          </p>
        </>
      ) : (
        <p className="rounded-2xl border-2 border-dashed border-ink/30 p-5 text-ink/70">
          Live exchange rates aren&apos;t available right now. Please check back later.
        </p>
      )}
    </section>
  );
};

export default CurrencyConverter;
