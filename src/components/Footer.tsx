import { getLocale, getTranslations } from "next-intl/server";
import { getFooterText, getNewsletterSettings, getModuleSettings, getSupportSettings } from "@/lib/cms";
import { Link } from "@/i18n/navigation";
import { NewsletterForm } from "./NewsletterForm";
import { CountryBadge } from "./CountryBadge";
import type { Locale } from "@/data/types";

// cacheComponents forbids current-time values in prerender; caching the
// build-time year keeps the prerender deterministic and still fresh per deploy.
async function copyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("sections");
  const ts = await getTranslations("support");
  const year = await copyrightYear();

  // Admin-editable copyright line (site_settings: footer_text); {year} is
  // replaced so admins can keep the current year automatically.
  const custom = await getFooterText();
  const raw = custom ? (locale === "bn" ? custom.bn || custom.en : custom.en || custom.bn) : null;
  const line = raw ? raw.replaceAll("{year}", String(year)) : t("footer", { year });

  const [newsletter, modules, supportCfg] = await Promise.all([
    getNewsletterSettings(),
    getModuleSettings(),
    getSupportSettings(),
  ]);

  return (
    <footer className="site">
      <div className="wrap" style={{ display: "grid", gap: 14 }}>
        {newsletter.enabled ? <NewsletterForm /> : null}
        <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
          <span data-ac="text">{line}</span>
          {supportCfg.enabled && supportCfg.showFooterLink ? (
            <Link href="/support" className="mute" style={{ fontSize: 14 }}>
              {ts("footerLink")}
            </Link>
          ) : null}
          {modules.countryBadge ? <CountryBadge /> : null}
        </div>
      </div>
    </footer>
  );
}
