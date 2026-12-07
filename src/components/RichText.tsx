import {
  PrismicRichText,
  type JSXMapSerializer,
  type PrismicRichTextProps,
} from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";

const defaultComponents: JSXMapSerializer = {
  heading1: ({ children }) => (
    <h1 className="font-display text-5xl leading-[1.05] font-semibold tracking-tight md:text-7xl">
      {children}
    </h1>
  ),
  heading2: ({ children }) => (
    <h2 className="font-display mt-12 mb-4 text-3xl leading-tight font-semibold tracking-tight md:text-4xl first:mt-0">
      {children}
    </h2>
  ),
  heading3: ({ children }) => (
    <h3 className="font-display mt-8 mb-3 text-2xl font-semibold first:mt-0">
      {children}
    </h3>
  ),
  paragraph: ({ children }) => (
    <p className="mb-5 text-lg leading-relaxed last:mb-0">{children}</p>
  ),
  list: ({ children }) => (
    <ul className="mb-5 list-disc space-y-2 pl-6 text-lg leading-relaxed">
      {children}
    </ul>
  ),
  oList: ({ children }) => (
    <ol className="mb-5 list-decimal space-y-2 pl-6 text-lg leading-relaxed">
      {children}
    </ol>
  ),
  strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
  hyperlink: ({ node, children }) => (
    <PrismicNextLink
      field={node.data}
      className="font-medium underline decoration-[var(--accent,#FF5A3C)] decoration-2 underline-offset-4 hover:bg-[var(--tint,#FFE7E1)]"
    >
      {children}
    </PrismicNextLink>
  ),
  label: ({ node, children }) =>
    node.data.label === "highlight" ? (
      <mark className="highlight">{children}</mark>
    ) : (
      <span className={node.data.label}>{children}</span>
    ),
};

export function RichText({ components, ...props }: PrismicRichTextProps) {
  return (
    <PrismicRichText
      components={{ ...defaultComponents, ...components }}
      {...props}
    />
  );
}
