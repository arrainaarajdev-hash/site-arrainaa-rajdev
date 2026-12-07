import type { Content } from "@prismicio/client";
import { isFilled } from "@prismicio/client";
import { RichText } from "./RichText";

export function Footer({ settings }: { settings: Content.SettingsDocument | null }) {
  const title = settings?.data.site_title || "The Solo Compass";

  return (
    <footer className="mt-24 bg-ink text-cream">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        {settings?.data.mantra && (
          <p className="font-display mb-8 max-w-3xl text-3xl leading-tight font-semibold md:text-5xl">
            “{settings.data.mantra}”
          </p>
        )}
        <p className="mb-6 max-w-3xl text-sm text-cream/60">
          Prices, visa rules and safety advice change. Use this site to plan, then check official
          government travel advice and current prices before you book or travel.
        </p>
        <div className="flex flex-col gap-4 border-t border-cream/20 pt-6 text-sm text-cream/70 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {title}
          </p>
          {isFilled.richText(settings?.data.footer_text) && (
            <div className="[&_p]:mb-0 [&_p]:text-sm">
              <RichText field={settings!.data.footer_text} />
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
