import Link from "next/link";
import { asText, isFilled } from "@prismicio/client";
import type { Content } from "@prismicio/client";
import { themeStyle } from "@/lib/themes";

type Props = {
  pillar: Content.BlogPostDocument["data"]["pillar"];
  linked?: boolean;
};

export function PillarBadge({ pillar, linked = true }: Props) {
  if (!isFilled.contentRelationship(pillar) || !pillar.data) return null;

  const label = (
    <>
      <span aria-hidden>{pillar.data.emoji}</span> {asText(pillar.data.name)}
    </>
  );
  const className =
    "inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-3 py-1 text-sm font-semibold text-[var(--on-accent)]";

  return linked && pillar.uid ? (
    <Link
      href={`/pillars/${pillar.uid}`}
      className={`${className} transition hover:-translate-y-0.5`}
      style={themeStyle(pillar.data.theme)}
    >
      {label}
    </Link>
  ) : (
    <span className={className} style={themeStyle(pillar.data.theme)}>
      {label}
    </span>
  );
}
