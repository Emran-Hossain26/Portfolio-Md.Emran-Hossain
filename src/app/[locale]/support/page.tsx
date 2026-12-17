import { hasLocale } from "next-intl";
import { connection } from "next/server";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { resolvePageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { getSupportSettings } from "@/lib/cms";
import { SupportPayments } from "@/components/SupportPayments";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/data/types";

// Nonce-CSP layout is dynamic — this page renders per request.
export const instant = false;

export default async function SupportPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolved = (hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale) as Locale;
  setRequestLocale(resolved);
  await connection();

  const cfg = await getSupportSettings();
  if (!cfg.enabled) notFound();
  const t = await getTranslations({ locale: resolved, namespace: "support" });

  return (
    <main className="wrap" id="main">
      <Breadcrumbs items={[{ label: t("crumb") }]} />
      <section style={{ maxWidth: 860, margin: "0 auto", paddingBottom: 48 }}>
        <h1 style={{ fontSize: "clamp(26px, 3.4vw, 38px)", margin: "16px 0 12px" }}>{t("heading")}</h1>
        <p className="mute" style={{ fontSize: 17, maxWidth: "62ch", marginBottom: 24 }}>{t("thanks")}</p>

        <SupportPayments locale={resolved} cfg={cfg} />

        <div className="card" style={{ marginTop: 36, display: "grid", gap: 10 }}>
          <p style={{ margin: 0 }}>
            {cfg.repoUrl ? (
              <a href={cfg.repoUrl} target="_blank" rel="noopener noreferrer">
                {t("repoLink")}
              </a>
            ) : null}
          </p>
          <p className="mute" style={{ margin: 0 }}>
            {t("contactNote")}{" "}
            <Link href="/contact">{t("contactLink")}</Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolved = (hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale) as Locale;
  const t = await getTranslations({
    locale: resolved,
    namespace: "meta.pages.support",
  });
  return resolvePageMetadata(resolved, "/support", t("title"), t("description"));
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}
