import Link from "next/link";
import { PrismicNextLink } from "@prismicio/next";
import type { Content } from "@prismicio/client";

export function Header({ settings }: { settings: Content.SettingsDocument | null }) {
  const title = settings?.data.site_title || "Delusionally Optimistic";
  const nav = settings?.data.navigation ?? [];

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-4 md:px-6">
        <Link href="/" className="font-display text-xl font-semibold tracking-tight md:text-2xl">
          {title}
          <span className="text-coral">.</span>
        </Link>
        {nav.length > 0 && (
          <nav aria-label="Main">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-semibold md:text-base">
              {nav.map((item, i) => (
                <li key={i}>
                  <PrismicNextLink
                    field={item.link}
                    className="decoration-coral decoration-2 underline-offset-4 hover:underline"
                  >
                    {item.label}
                  </PrismicNextLink>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
