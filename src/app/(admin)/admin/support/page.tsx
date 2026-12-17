import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdmin } from "@/lib/supabase/admin-auth";
import { saveSupportAction } from "@/app/(admin)/actions";
import { getSupportSettings } from "@/lib/cms";

const ERRORS: Record<string, string> = {
  type: "QR image must be PNG, JPG or WebP.",
  size: "QR image is larger than 4 MB.",
  upload: "QR upload failed. Try again.",
};

export default async function SupportAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await requireAdmin();
  const { saved, error } = await searchParams;
  const c = await getSupportSettings();
  return (
    <AdminShell current="/admin/support" heading="Support / Donate page">
      {saved ? <p className="admin-check pass">Saved.</p> : null}
      {error ? <p className="admin-check fail">{ERRORS[error] ?? "Could not save."}</p> : null}
      <p className="admin-note">
        Controls the public <code>/support</code> page. QR images stay hidden until a visitor clicks
        &quot;Support / Donate&quot; and then &quot;Show QR code&quot;. Leave optional fields empty to hide them.
      </p>
      <form action={saveSupportAction} className="admin-editor" encType="multipart/form-data">
        <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <input name="enabled" type="checkbox" defaultChecked={c.enabled} /> Page enabled (off = /support returns 404)
        </label>
        <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <input name="showFooterLink" type="checkbox" defaultChecked={c.showFooterLink} /> Show link in site footer
        </label>
        <label>
          GitHub repo URL (https)
          <input name="repoUrl" type="url" defaultValue={c.repoUrl} />
        </label>

        <h3>bKash</h3>
        <label>
          bKash number
          <input name="bkash_number" defaultValue={c.bkash.number} required />
        </label>
        <label>
          Account type (EN)
          <input name="bkash_type_en" defaultValue={c.bkash.type.en} placeholder="Personal / Merchant" />
        </label>
        <label>
          Account type (BN)
          <input name="bkash_type_bn" defaultValue={c.bkash.type.bn} placeholder="পার্সোনাল / মার্চেন্ট" />
        </label>
        <label>
          bKash QR image (PNG/JPG/WebP, max 4 MB) — leave empty to keep current
          <input name="bkash_qr" type="file" accept="image/png,image/jpeg,image/webp" />
        </label>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={c.bkash.qrImage} alt="Current bKash QR" width={120} style={{ height: "auto", background: "#fff", borderRadius: 8 }} />
        <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <input name="bkash_qr_reset" type="checkbox" /> Reset to the built-in default QR
        </label>

        <h3>Bank / Bangla QR</h3>
        <label>
          Bank name
          <input name="bank_bankName" defaultValue={c.bank.bankName} />
        </label>
        <label>
          Account name
          <input name="bank_accountName" defaultValue={c.bank.accountName} />
        </label>
        <label>
          Account number (masked, shown publicly)
          <input name="bank_accountNumberMasked" defaultValue={c.bank.accountNumberMasked} />
        </label>
        <label>
          Full account number (optional — if set it is shown instead and enables the Copy button)
          <input name="bank_accountNumberFull" defaultValue={c.bank.accountNumberFull} inputMode="numeric" />
        </label>
        <label>
          Branch (optional)
          <input name="bank_branch" defaultValue={c.bank.branch} />
        </label>
        <label>
          Routing number (optional)
          <input name="bank_routing" defaultValue={c.bank.routing} />
        </label>
        <label>
          Bangla QR image (PNG/JPG/WebP, max 4 MB) — leave empty to keep current
          <input name="bank_qr" type="file" accept="image/png,image/jpeg,image/webp" />
        </label>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={c.bank.qrImage} alt="Current Bangla QR" width={120} style={{ height: "auto", background: "#fff", borderRadius: 8 }} />
        <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <input name="bank_qr_reset" type="checkbox" /> Reset to the built-in default QR
        </label>

        <h3>International (optional)</h3>
        <label>
          GitHub Sponsors URL
          <input name="githubSponsorsUrl" type="url" defaultValue={c.githubSponsorsUrl} placeholder="https://github.com/sponsors/Emran-Hossain26" />
        </label>
        <label>
          Buy Me a Coffee URL
          <input name="buyMeACoffeeUrl" type="url" defaultValue={c.buyMeACoffeeUrl} placeholder="https://buymeacoffee.com/…" />
        </label>

        <div className="admin-actions">
          <button type="submit" className="btn p">Save</button>
        </div>
      </form>
    </AdminShell>
  );
}
