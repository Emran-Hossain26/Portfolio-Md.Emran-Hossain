"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import type { SupportSettings } from "@/data/support";

type MethodKey = "bkash" | "bank";

/**
 * Donation flow: nothing payment-related is shown until the visitor clicks
 * "Support / Donate". Each method's QR image is then revealed only on its own
 * "Show QR" click, so the images are never fetched for casual visitors.
 */
export function SupportPayments({ locale, cfg }: { locale: "en" | "bn"; cfg: SupportSettings }) {
  const t = useTranslations("support");
  const [open, setOpen] = useState(false);
  const [qr, setQr] = useState<Record<MethodKey, boolean>>({ bkash: false, bank: false });
  const [copied, setCopied] = useState<string | null>(null);
  const [zoom, setZoom] = useState<MethodKey | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (zoom && !d.open) d.showModal();
    if (!zoom && d.open) d.close();
  }, [zoom]);

  const copy = useCallback(async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Clipboard API blocked (insecure context / permissions): fall back to a hidden textarea.
      const ta = document.createElement("textarea");
      ta.value = value;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
        return;
      } finally {
        ta.remove();
      }
    }
    setCopied(id);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(null), 2000);
  }, []);

  const { bkash, bank } = cfg;
  const bkashDigits = bkash.number.replace(/\D/g, "");
  const toggleQr = (k: MethodKey) => setQr((s) => ({ ...s, [k]: !s[k] }));

  const methods: {
    key: MethodKey;
    title: string;
    qrImage: string;
    w: number;
    h: number;
    alt: string;
    file: string;
  }[] = [
    { key: "bkash", title: t("bkash.title"), qrImage: bkash.qrImage, w: bkash.qrWidth, h: bkash.qrHeight, alt: t("bkash.qrAlt"), file: "bkash-qr.jpg" },
    { key: "bank", title: t("bank.title"), qrImage: bank.qrImage, w: bank.qrWidth, h: bank.qrHeight, alt: t("bank.qrAlt"), file: "bangla-qr.jpg" },
  ];
  const zoomed = methods.find((m) => m.key === zoom);

  const row = (label: string, value: string) => (
    <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", borderBottom: "1px dashed var(--line)", paddingBottom: 6 }}>
      <span className="mute" style={{ fontSize: 14 }}>{label}</span>
      <b style={{ overflowWrap: "anywhere" }}>{value}</b>
    </div>
  );

  const qrBlock = (m: (typeof methods)[number]) => (
    <>
      <button
        type="button"
        className="btn"
        aria-expanded={qr[m.key]}
        aria-controls={`qr-${m.key}`}
        onClick={() => toggleQr(m.key)}
      >
        {qr[m.key] ? t("hideQr") : t("showQr")}
      </button>
      {qr[m.key] ? (
        <div id={`qr-${m.key}`} style={{ display: "grid", gap: 10, justifyItems: "center" }}>
          <button
            type="button"
            onClick={() => setZoom(m.key)}
            aria-label={t("zoom")}
            style={{ padding: 0, border: "1px solid var(--line)", borderRadius: 12, background: "#fff", cursor: "zoom-in", overflow: "hidden", lineHeight: 0 }}
          >
            <Image src={m.qrImage} alt={m.alt} width={m.w} height={m.h} sizes="(max-width: 640px) 80vw, 320px" style={{ width: "min(100%, 300px)", height: "auto" }} />
          </button>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
            <button type="button" className="btn" onClick={() => setZoom(m.key)}>{t("zoom")}</button>
            <a className="btn" href={m.qrImage} download={m.file}>{t("download")}</a>
          </div>
          <p className="mute" style={{ margin: 0, fontSize: 13, textAlign: "center" }}>{t("scanHint")}</p>
        </div>
      ) : null}
    </>
  );

  return (
    <div>
      {!open ? (
        <button
          type="button"
          className="btn p"
          aria-expanded={false}
          aria-controls="support-methods"
          onClick={() => setOpen(true)}
        >
          {t("cta")}
        </button>
      ) : (
        <div id="support-methods" style={{ display: "grid", gap: 16 }}>
          <p className="mute" style={{ margin: 0 }}>{t("choose")}</p>
          <div className="grid" style={{ gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))" }}>
            {/* bKash */}
            <div className="card" style={{ display: "grid", gap: 12, alignContent: "start" }}>
              <h2 style={{ margin: 0, fontSize: 20 }}>{methods[0].title}</h2>
              {row(t("bkash.number"), bkash.number)}
              {row(t("bkash.type"), bkash.type[locale])}
              <button type="button" className="btn" onClick={() => copy("bkash", bkashDigits)}>
                {copied === "bkash" ? t("copied") : t("bkash.copy")}
              </button>
              {qrBlock(methods[0])}
            </div>

            {/* Bank / Bangla QR */}
            <div className="card" style={{ display: "grid", gap: 12, alignContent: "start" }}>
              <h2 style={{ margin: 0, fontSize: 20 }}>{methods[1].title}</h2>
              {row(t("bank.bankName"), bank.bankName)}
              {row(t("bank.accountName"), bank.accountName)}
              {row(t("bank.accountNumber"), bank.accountNumberFull || bank.accountNumberMasked)}
              {bank.branch ? row(t("bank.branch"), bank.branch) : null}
              {bank.routing ? row(t("bank.routing"), bank.routing) : null}
              {bank.accountNumberFull ? (
                <button type="button" className="btn" onClick={() => copy("bank", bank.accountNumberFull)}>
                  {copied === "bank" ? t("copied") : t("bank.copy")}
                </button>
              ) : null}
              {qrBlock(methods[1])}
            </div>

            {/* Optional international slots: render only when configured. */}
            {cfg.githubSponsorsUrl || cfg.buyMeACoffeeUrl ? (
              <div className="card" style={{ display: "grid", gap: 12, alignContent: "start" }}>
                <h2 style={{ margin: 0, fontSize: 20 }}>{t("intl.title")}</h2>
                <p className="mute" style={{ margin: 0 }}>{t("intl.text")}</p>
                {cfg.githubSponsorsUrl ? (
                  <a className="btn" href={cfg.githubSponsorsUrl} target="_blank" rel="noopener noreferrer">GitHub Sponsors</a>
                ) : null}
                {cfg.buyMeACoffeeUrl ? (
                  <a className="btn" href={cfg.buyMeACoffeeUrl} target="_blank" rel="noopener noreferrer">Buy Me a Coffee</a>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      )}

      {/* Polite "Copied!" announcement for screen readers + visible toast. */}
      <div role="status" aria-live="polite" style={{ position: "fixed", left: 0, right: 0, bottom: 20, display: "flex", justifyContent: "center", pointerEvents: "none", zIndex: 30 }}>
        {copied ? (
          <span style={{ background: "var(--ink)", color: "var(--bg)", padding: "8px 16px", borderRadius: 999, fontSize: 14 }}>
            {t("copied")}
          </span>
        ) : null}
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setZoom(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setZoom(null);
        }}
        aria-label={t("zoom")}
        style={{ border: "1px solid var(--line)", borderRadius: 14, padding: 12, background: "#fff", maxWidth: "min(96vw, 480px)", maxHeight: "96vh", overflow: "auto", margin: "auto" }}
      >
        {zoomed ? (
          <div style={{ display: "grid", gap: 10, justifyItems: "center" }}>
            <Image src={zoomed.qrImage} alt={zoomed.alt} width={zoomed.w} height={zoomed.h} sizes="96vw" style={{ width: "100%", height: "auto", maxHeight: "80vh", objectFit: "contain" }} />
            <div style={{ display: "flex", gap: 8 }}>
              <a className="btn" href={zoomed.qrImage} download={zoomed.file} style={{ color: "#0F1B2D" }}>{t("download")}</a>
              <button type="button" className="btn" onClick={() => setZoom(null)} style={{ color: "#0F1B2D", background: "#fff" }}>{t("close")}</button>
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
