import Link from "next/link";
import { asText, type Content } from "@prismicio/client";
import { TOPICS } from "@/lib/labels";

export function GuideCard({ guide }: { guide: Content.GuideDocument }) {
  const g = guide.data;
  const topic = TOPICS[g.topic ?? "planning"] ?? TOPICS.planning;

  return (
    <article className="group relative flex h-full flex-col rounded-3xl border-2 border-ink bg-cream p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-[6px_6px_0_0_var(--ink)]">
      <span className="text-4xl" aria-hidden>
        {g.emoji || topic.emoji}
      </span>
      <p className="mt-4 text-xs font-bold tracking-widest text-coral uppercase">{topic.label}</p>
      <h3 className="font-display mt-1 text-2xl leading-snug font-semibold">
        <Link href={`/guides/${guide.uid}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-coral group-hover:decoration-2 group-hover:underline-offset-4">
          {asText(g.title)}
        </Link>
      </h3>
      {g.excerpt && <p className="mt-2 leading-relaxed text-ink/75">{g.excerpt}</p>}
      {g.reading_time && (
        <p className="mt-auto pt-4 text-sm font-medium text-ink/55">{g.reading_time} min read</p>
      )}
    </article>
  );
}
